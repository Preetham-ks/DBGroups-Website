import { createHmac, timingSafeEqual } from 'crypto'

export const COOKIE_NAME = 'db-admin-session'

const SESSION_DURATION_MS = 8 * 60 * 60 * 1000 // 8 hours — matches cookie maxAge

/**
 * Creates an HMAC-SHA256 signed session token.
 * Format: base64url(payload).hex(signature)
 * Payload: JSON { sub: email, exp: unix timestamp ms }
 */
export function createSessionToken(email: string): string {
  const payload = Buffer.from(
    JSON.stringify({ sub: email, exp: Date.now() + SESSION_DURATION_MS }),
  ).toString('base64url')

  const secret = process.env.AUTH_SECRET ?? ''
  const sig = createHmac('sha256', secret).update(payload).digest('hex')

  return `${payload}.${sig}`
}

/**
 * Verifies a session token.
 * Returns { email } if valid and unexpired, null otherwise.
 * Uses timingSafeEqual for the HMAC comparison to prevent timing attacks.
 */
export function verifySessionToken(token: string): { email: string } | null {
  try {
    const dotIndex = token.lastIndexOf('.')
    if (dotIndex === -1) return null

    const payload = token.slice(0, dotIndex)
    const sig = token.slice(dotIndex + 1)

    if (!payload || !sig) return null

    const secret = process.env.AUTH_SECRET ?? ''
    // If no secret is configured, no token can ever be valid.
    if (!secret) return null

    const expected = createHmac('sha256', secret).update(payload).digest('hex')
    const expectedBuf = Buffer.from(expected, 'hex')
    const actualBuf = Buffer.from(sig, 'hex')

    // timingSafeEqual requires same-length buffers.
    if (expectedBuf.length !== actualBuf.length) return null
    if (!timingSafeEqual(expectedBuf, actualBuf)) return null

    const { sub, exp } = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    if (!sub || typeof exp !== 'number' || Date.now() > exp) return null

    return { email: sub as string }
  } catch {
    return null
  }
}
