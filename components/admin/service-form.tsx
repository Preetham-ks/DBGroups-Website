'use client'

import { useActionState, useState } from 'react'
import { useFormStatus } from 'react-dom'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import type { Service } from '@/lib/db/schema'
import type { ServiceFormState } from '@/app/admin/services/actions'

// Duplicated intentionally from components/services.tsx's internal ICON_MAP keys.
// components/services.tsx is not modified, so this list is kept in sync by hand.
// If a new icon is ever added to the public site's ICON_MAP, add it here too.
const ICON_OPTIONS = ['Building2', 'Sofa', 'PencilRuler', 'Hammer', 'Lightbulb', 'KeyRound']

const initialState: ServiceFormState = { status: 'idle', message: '' }

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-+|-+$)/g, '')
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-3 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
    >
      {pending ? 'Saving…' : label}
    </button>
  )
}

export function ServiceForm({
  action,
  service,
  submitLabel,
}: {
  action: (prevState: ServiceFormState, formData: FormData) => Promise<ServiceFormState>
  service?: Service
  submitLabel: string
}) {
  const [state, formAction] = useActionState(action, initialState)
  const [slug, setSlug] = useState(service?.slug ?? '')
  const [slugTouched, setSlugTouched] = useState(false)

  return (
    <form action={formAction} className="grid max-w-2xl gap-6">
      <div className="grid gap-2">
        <Label htmlFor="title">Title *</Label>
        <Input
          id="title"
          name="title"
          required
          defaultValue={service?.title}
          onChange={(e) => {
            if (!slugTouched) setSlug(slugify(e.target.value))
          }}
          placeholder="e.g. Lighting & Styling"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="slug">Slug *</Label>
        <Input
          id="slug"
          name="slug"
          required
          value={slug}
          onChange={(e) => {
            setSlugTouched(true)
            setSlug(e.target.value)
          }}
          placeholder="e.g. lighting-styling"
        />
        <p className="text-xs text-muted-foreground">
          Auto-generated from the title. Edit manually if needed — must be unique.
        </p>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          rows={3}
          defaultValue={service?.description ?? ''}
          placeholder="Short description shown on the homepage card"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="icon">Icon</Label>
        <select
          id="icon"
          name="icon"
          defaultValue={service?.icon ?? ICON_OPTIONS[0]}
          className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          {ICON_OPTIONS.map((icon) => (
            <option key={icon} value={icon}>
              {icon}
            </option>
          ))}
        </select>
        <p className="text-xs text-muted-foreground">
          Must match an icon supported by the live site.
        </p>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="displayOrder">Display order</Label>
        <Input
          id="displayOrder"
          name="displayOrder"
          type="number"
          defaultValue={service?.displayOrder ?? 0}
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          id="published"
          name="published"
          type="checkbox"
          defaultChecked={service ? service.published === 'true' : false}
          className="h-4 w-4 rounded border border-input accent-primary"
        />
        <Label htmlFor="published">Published (visible on the live site)</Label>
      </div>

      {state.status === 'error' && <p className="text-sm text-destructive">{state.message}</p>}

      <div>
        <SubmitButton label={submitLabel} />
      </div>
    </form>
  )
}
