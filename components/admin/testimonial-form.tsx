'use client'

import { useActionState } from 'react'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { SubmitButton } from '@/components/admin/submit-button'
import { PublishedCheckbox } from '@/components/admin/published-checkbox'
import { initialFormState, type FormState } from '@/lib/admin/form-state'
import type { Testimonial } from '@/lib/db/schema'

const RATING_OPTIONS = ['5', '4', '3', '2', '1']

export function TestimonialForm({
  action,
  testimonial,
  submitLabel,
}: {
  action: (prevState: FormState, formData: FormData) => Promise<FormState>
  testimonial?: Testimonial
  submitLabel: string
}) {
  const [state, formAction] = useActionState(action, initialFormState)

  return (
    <form action={formAction} className="grid max-w-2xl gap-6">
      <div className="grid gap-2">
        <Label htmlFor="clientName">Client name *</Label>
        <Input
          id="clientName"
          name="clientName"
          required
          defaultValue={testimonial?.clientName}
          placeholder="e.g. Priya & Arjun Mehta"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="clientTitle">Client title / project</Label>
        <Input
          id="clientTitle"
          name="clientTitle"
          defaultValue={testimonial?.clientTitle ?? ''}
          placeholder="e.g. Private Villa, Hillside"
        />
        <p className="text-xs text-muted-foreground">
          Shown beneath the client&apos;s name on the homepage.
        </p>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="quote">Quote *</Label>
        <Textarea
          id="quote"
          name="quote"
          required
          rows={4}
          defaultValue={testimonial?.quote}
          placeholder="DB Group took our vague vision and turned it into a home that genuinely takes your breath away…"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="rating">Rating</Label>
        <select
          id="rating"
          name="rating"
          defaultValue={testimonial?.rating ?? '5'}
          className="h-9 w-32 rounded-md border border-input bg-transparent px-3 py-1 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          {RATING_OPTIONS.map((r) => (
            <option key={r} value={r}>
              {r} star{r !== '1' ? 's' : ''}
            </option>
          ))}
        </select>
        <p className="text-xs text-muted-foreground">
          The public homepage always renders 5 stars; this value is stored for future use.
        </p>
      </div>

      <PublishedCheckbox
        defaultChecked={testimonial ? testimonial.published === 'true' : false}
      />

      {state.status === 'error' && (
        <p className="text-sm text-destructive">{state.message}</p>
      )}

      <div>
        <SubmitButton label={submitLabel} />
      </div>
    </form>
  )
}
