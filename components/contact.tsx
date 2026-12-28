'use client'

import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react'
import { submitLead, type LeadState } from '@/app/actions/leads'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

const initialState: LeadState = { status: 'idle', message: '' }

const PROJECT_TYPES = [
  'New Construction',
  'Interior Design',
  'Renovation',
  'Architecture',
  'Commercial',
  'Other',
]

const BUDGETS = [
  'Under $50k',
  '$50k – $150k',
  '$150k – $500k',
  '$500k+',
]

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex w-full items-center justify-center rounded-sm bg-primary px-8 py-4 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
    >
      {pending ? 'Sending…' : 'Send Inquiry'}
    </button>
  )
}

export function Contact() {
  const [state, formAction] = useActionState(submitLead, initialState)

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <span className="mb-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
            <span className="h-px w-8 bg-primary" />
            Get in Touch
          </span>
          <h2 className="text-balance font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Let&apos;s build what you dream
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            Share a few details about your project and our team will respond
            within one business day to schedule your private consultation.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-primary/10 text-primary">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Call</p>
                <p className="text-foreground">+1 (555) 012-3456</p>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-primary/10 text-primary">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Email</p>
                <p className="text-foreground">studio@dbgroup.com</p>
              </div>
            </li>
            <li className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Studio</p>
                <p className="text-foreground">128 Atelier Avenue, Design District</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="rounded-sm border border-border/60 bg-card p-6 sm:p-10">
          {state.status === 'success' ? (
            <div className="flex h-full min-h-[24rem] flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-14 w-14 text-primary" />
              <h3 className="mt-6 font-serif text-2xl text-foreground">
                Inquiry received
              </h3>
              <p className="mt-3 max-w-sm text-pretty leading-relaxed text-muted-foreground">
                {state.message}
              </p>
            </div>
          ) : (
            <form action={formAction} className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full name *</Label>
                  <Input id="name" name="name" required placeholder="Jane Doe" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" name="email" type="email" required placeholder="jane@email.com" />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" placeholder="+1 (555) 000-0000" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="projectType">Project type</Label>
                  <select
                    id="projectType"
                    name="projectType"
                    defaultValue=""
                    className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    <option value="" disabled>
                      Select one
                    </option>
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="budget">Estimated budget</Label>
                <select
                  id="budget"
                  name="budget"
                  defaultValue=""
                  className="h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  <option value="" disabled>
                    Select a range
                  </option>
                  {BUDGETS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="message">Tell us about your project *</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="I'd love to renovate my apartment into a warm, modern space…"
                />
              </div>

              {state.status === 'error' && (
                <p className="text-sm text-destructive">{state.message}</p>
              )}

              <SubmitButton />
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
