import { notFound } from 'next/navigation'

import { getTestimonialById } from '@/lib/db/queries'
import { updateTestimonial } from '@/app/admin/testimonials/actions'
import { TestimonialForm } from '@/components/admin/testimonial-form'

export default async function EditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const testimonialId = Number(id)

  if (!Number.isFinite(testimonialId)) {
    notFound()
  }

  const testimonial = await getTestimonialById(testimonialId)

  if (!testimonial) {
    notFound()
  }

  const boundUpdateTestimonial = updateTestimonial.bind(null, testimonialId)

  return (
    <div>
      <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
        <span className="h-px w-8 bg-primary" />
        Testimonials
      </span>
      <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
        Edit Testimonial
      </h1>

      <div className="mt-8">
        <TestimonialForm
          action={boundUpdateTestimonial}
          testimonial={testimonial}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  )
}
