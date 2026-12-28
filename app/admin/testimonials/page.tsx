import Link from 'next/link'
import { Plus } from 'lucide-react'

import { getAllTestimonialsForAdmin } from '@/lib/db/queries'
import { deleteTestimonial } from '@/app/admin/testimonials/actions'
import { StatusBadge } from '@/components/admin/status-badge'
import { DeleteButton } from '@/components/admin/delete-button'

export default async function AdminTestimonialsPage() {
  const allTestimonials = await getAllTestimonialsForAdmin()

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
            <span className="h-px w-8 bg-primary" />
            Content
          </span>
          <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
            Testimonials
          </h1>
        </div>
        <Link
          href="/admin/testimonials/new"
          className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          New Testimonial
        </Link>
      </div>

      <div className="mt-10 overflow-hidden rounded-sm border border-border/60">
        {allTestimonials.length === 0 ? (
          <p className="p-8 text-sm text-muted-foreground">
            No testimonials yet. Create your first one.
          </p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border/60 bg-card/40 text-xs uppercase tracking-[0.15em] text-muted-foreground">
              <tr>
                <th className="px-6 py-3">Client</th>
                <th className="px-6 py-3">Title / Project</th>
                <th className="px-6 py-3">Quote</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {allTestimonials.map((testimonial) => (
                <tr key={testimonial.id} className="border-b border-border/60 last:border-0">
                  <td className="px-6 py-4 font-serif text-base text-foreground">
                    {testimonial.clientName}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {testimonial.clientTitle || '—'}
                  </td>
                  <td className="max-w-xs px-6 py-4 text-muted-foreground">
                    <span className="line-clamp-2">{testimonial.quote}</span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge published={testimonial.published} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/testimonials/${testimonial.id}/edit`}
                        className="rounded-sm border border-border px-3 py-1.5 text-xs tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        Edit
                      </Link>
                      <DeleteButton
                        action={deleteTestimonial.bind(null, testimonial.id)}
                        confirmMessage={`Delete testimonial from "${testimonial.clientName}"? This cannot be undone.`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
