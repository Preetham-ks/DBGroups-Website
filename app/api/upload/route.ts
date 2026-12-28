import { randomUUID } from 'crypto'
import { extname } from 'path'
import { NextRequest, NextResponse } from 'next/server'

import { COOKIE_NAME, verifySessionToken } from '@/lib/auth/token'

export const runtime = 'nodejs'

const MAX_BYTES = 4 * 1024 * 1024 // 4 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

// In-memory upload store (replaces @vercel/blob — data is lost on container restart)
const memoryUploads = new Map<string, { buffer: Buffer; contentType: string }>()

// ── Magic byte signatures ─────────────────────────────────────────────────────
const MIN_MAGIC_BYTES = 12

function isValidImageBuffer(buf: Buffer): boolean {
  if (buf.length < MIN_MAGIC_BYTES) return false

  // JPEG: FF D8 FF
  const isJpeg =
    buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  const isPng =
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 &&
    buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a

  // WebP: RIFF at 0–3, WEBP at 8–11
  const isWebp =
    buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
    buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50

  // GIF87a: 47 49 46 38 37 61  |  GIF89a: 47 49 46 38 39 61
  const isGif =
    buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38 &&
    (buf[4] === 0x37 || buf[4] === 0x39) && buf[5] === 0x61

  return isJpeg || isPng || isWebp || isGif
}
// ─────────────────────────────────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id')
  if (!id) {
    return NextResponse.json({ error: 'Missing file id.' }, { status: 400 })
  }

  const entry = memoryUploads.get(id)
  if (!entry) {
    return NextResponse.json({ error: 'File not found.' }, { status: 404 })
  }

  return new NextResponse(new Uint8Array(entry.buffer), {
    status: 200,
    headers: {
      'Content-Type': entry.contentType,
      'Cache-Control': 'public, max-age=3600',
    },
  })
}

export async function POST(req: NextRequest) {
  // ── Authentication ────────────────────────────────────────────────────────
  const token = req.cookies.get(COOKIE_NAME)?.value
  if (!token || !verifySessionToken(token)) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 })
  }
  // ─────────────────────────────────────────────────────────────────────────

  const formData = await req.formData()
  const file = formData.get('file')

  if (!file || typeof file === 'string') {
    return NextResponse.json({ error: 'No file provided.' }, { status: 400 })
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json(
      { error: 'Invalid file type. Please upload a JPEG, PNG, WEBP, or GIF.' },
      { status: 400 },
    )
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: 'File too large. Maximum size is 4 MB.' },
      { status: 400 },
    )
  }

  const buffer = Buffer.from(await file.arrayBuffer())

  // ── Magic byte verification ───────────────────────────────────────────────
  if (!isValidImageBuffer(buffer)) {
    return NextResponse.json(
      { error: 'File content does not match a supported image format (JPEG, PNG, WEBP, or GIF).' },
      { status: 400 },
    )
  }
  // ─────────────────────────────────────────────────────────────────────────

  const ext = extname(file.name).toLowerCase() || '.jpg'
  const filename = `${randomUUID()}${ext}`

  memoryUploads.set(filename, { buffer, contentType: file.type })

  return NextResponse.json({ path: `/api/upload?id=${encodeURIComponent(filename)}` })
}