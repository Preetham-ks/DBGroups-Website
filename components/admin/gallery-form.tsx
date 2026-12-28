'use client'

import { useActionState } from 'react'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { SubmitButton } from '@/components/admin/submit-button'
import { PublishedCheckbox } from '@/components/admin/published-checkbox'
import { ImageUpload } from '@/components/admin/image-upload'
import { initialFormState, type FormState } from '@/lib/admin/form-state'
import type { GalleryItem } from '@/lib/db/schema'

// Mirrors the project_type_category enum in schema.ts.
// Duplicated locally so components/portfolio.tsx is never touched.
const CATEGORY_OPTIONS: { value: string; label: string }[] = [
  { value: '', label: 'None' },
  { value: 'construction', label: 'Construction' },
  { value: 'interior_design', label: 'Interior Design' },
  { value: 'architecture', label: 'Architecture' },
  { value: 'renovation', label: 'Renovation' },
]

export function GalleryForm({
  action,
  item,
  submitLabel,
}: {
  action: (prevState: FormState, formData: FormData) => Promise<FormState>
  item?: GalleryItem
  submitLabel: string
}) {
  const [state, formAction] = useActionState(action, initialFormState)

  return (
    <form action={formAction} className="grid max-w-2xl gap-6">
      <div className="grid gap-2">
        <Label htmlFor="title">Title *</Label>
        <Input
          id="title"
          name="title"
          required
          defaultValue={item?.title}
          placeholder="e.g. Brass & Marble Kitchen"
        />
      </div>

      <ImageUpload
        name="imageUrl"
        defaultValue={item?.imageUrl}
        label="Image"
        required
      />

      <div className="grid gap-2">
        <Label htmlFor="category">Category</Label>
        <select
          id="category"
          name="category"
          defaultValue={item?.category ?? ''}
          className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          {CATEGORY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <p className="text-xs text-muted-foreground">Optional — used to filter by project type.</p>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="displayOrder">Display order</Label>
        <Input
          id="displayOrder"
          name="displayOrder"
          type="number"
          defaultValue={item?.displayOrder ?? 0}
        />
        <p className="text-xs text-muted-foreground">
          Lower numbers appear first. Defaults to 0.
        </p>
      </div>

      <PublishedCheckbox defaultChecked={item ? item.published === 'true' : false} />

      {state.status === 'error' && (
        <p className="text-sm text-destructive">{state.message}</p>
      )}

      <div>
        <SubmitButton label={submitLabel} />
      </div>
    </form>
  )
}
