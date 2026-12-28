'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { UploadCloud, X, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  /** The hidden input name read by the Server Action (e.g. "imageUrl", "coverImage") */
  name: string
  /** Current saved path, pre-filled when editing an existing record */
  defaultValue?: string | null
  /** Whether a value is required — shown in the label */
  required?: boolean
  /** Human-readable field label */
  label?: string
}

export function ImageUpload({
  name,
  defaultValue,
  required = false,
  label = 'Image',
}: Props) {
  const [path, setPath] = useState<string>(defaultValue ?? '')
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleFile(file: File) {
    setError(null)
    setUploading(true)

    const body = new FormData()
    body.append('file', file)

    try {
      const res = await fetch('/api/upload', { method: 'POST', body })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error ?? 'Upload failed. Please try again.')
        return
      }

      setPath(data.path)
    } catch {
      setError('Upload failed. Please check your connection and try again.')
    } finally {
      setUploading(false)
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }

  function handleClear() {
    setPath('')
    setError(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className="grid gap-2">
      <label className="text-sm font-medium leading-none">
        {label}
        {required && <span className="ml-1 text-muted-foreground">*</span>}
      </label>

      {/* Hidden input carrying the path value — read by the Server Action */}
      <input type="hidden" name={name} value={path} />

      {path ? (
        /* Preview */
        <div className="relative overflow-hidden rounded-sm border border-border/60 bg-card">
          <div className="relative h-48 w-full">
            <Image
              src={path}
              alt="Preview"
              fill
              className="object-cover"
              unoptimized={path.startsWith('/uploads/')}
            />
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-border/60 px-4 py-3">
            <p className="truncate text-xs text-muted-foreground">{path}</p>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-border px-3 py-1.5 text-xs tracking-wide text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
            >
              <X className="h-3.5 w-3.5" />
              Replace
            </button>
          </div>
        </div>
      ) : (
        /* Drop zone */
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => inputRef.current?.click()}
          className={cn(
            'flex cursor-pointer flex-col items-center justify-center gap-3 rounded-sm border border-dashed border-border/60 bg-card px-6 py-10 text-center transition-colors hover:border-primary/50 hover:bg-card/80',
            uploading && 'pointer-events-none opacity-60',
          )}
        >
          {uploading ? (
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          ) : (
            <UploadCloud className="h-8 w-8 text-muted-foreground" />
          )}
          <div>
            <p className="text-sm text-foreground">
              {uploading ? 'Uploading…' : 'Click or drag an image here'}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              JPEG, PNG, WEBP or GIF — max 5 MB
            </p>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="sr-only"
            onChange={handleChange}
            disabled={uploading}
          />
        </div>
      )}

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}
