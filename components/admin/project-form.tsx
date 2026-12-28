'use client'

import { useActionState, useState } from 'react'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { SubmitButton } from '@/components/admin/submit-button'
import { PublishedCheckbox } from '@/components/admin/published-checkbox'
import { ImageUpload } from '@/components/admin/image-upload'
import { initialFormState, type FormState } from '@/lib/admin/form-state'
import type { Project } from '@/lib/db/schema'

// Local to this form, intentionally not shared yet (a dedicated refactoring
// pass will extract this alongside Services' inline slugify once all CRUD
// modules are complete).
function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-+|-+$)/g, '')
}

// Mirrors the project_type_category enum in schema.ts. Duplicated locally
// (same approach Services took with its icon list) so components/portfolio.tsx
// is never imported from or modified.
const TYPE_OPTIONS: { value: string; label: string }[] = [
  { value: 'construction', label: 'Construction' },
  { value: 'interior_design', label: 'Interior Design' },
  { value: 'architecture', label: 'Architecture' },
  { value: 'renovation', label: 'Renovation' },
]

function toDateInputValue(date: Date | string | null | undefined) {
  if (!date) return ''
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return ''
  return d.toISOString().slice(0, 10)
}

export function ProjectForm({
  action,
  project,
  submitLabel,
}: {
  action: (prevState: FormState, formData: FormData) => Promise<FormState>
  project?: Project
  submitLabel: string
}) {
  const [state, formAction] = useActionState(action, initialFormState)
  const [slug, setSlug] = useState(project?.slug ?? '')
  const [slugTouched, setSlugTouched] = useState(false)

  return (
    <form action={formAction} className="grid max-w-2xl gap-6">
      <div className="grid gap-2">
        <Label htmlFor="title">Title *</Label>
        <Input
          id="title"
          name="title"
          required
          defaultValue={project?.title}
          onChange={(e) => {
            if (!slugTouched) setSlug(slugify(e.target.value))
          }}
          placeholder="e.g. The Glasshouse Residence"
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
          placeholder="e.g. the-glasshouse-residence"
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
          defaultValue={project?.description ?? ''}
          placeholder="Short description of the project"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="type">Type *</Label>
        <select
          id="type"
          name="type"
          required
          defaultValue={project?.type ?? TYPE_OPTIONS[0].value}
          className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          {TYPE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="location">Location</Label>
        <Input
          id="location"
          name="location"
          defaultValue={project?.location ?? ''}
          placeholder="e.g. Hillside, CA"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="completedAt">Completed on</Label>
        <Input
          id="completedAt"
          name="completedAt"
          type="date"
          defaultValue={toDateInputValue(project?.completedAt)}
        />
        <p className="text-xs text-muted-foreground">
          Optional — leave blank if still in progress.
        </p>
      </div>

      <ImageUpload
        name="coverImage"
        defaultValue={project?.coverImage}
        label="Cover image"
      />

      <PublishedCheckbox defaultChecked={project ? project.published === 'true' : false} />

      {state.status === 'error' && <p className="text-sm text-destructive">{state.message}</p>}

      <div>
        <SubmitButton label={submitLabel} />
      </div>
    </form>
  )
}
