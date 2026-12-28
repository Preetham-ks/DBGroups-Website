import { TestimonialForm } from '@/components/admin/testimonial-form'
import { createTestimonial } from '@/app/admin/testimonials/actions'

export default function NewTestimonialPage() {
  return (
    <div>
      <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
        <span className="h-px w-8 bg-primary" />
        Testimonials
      </span>
      <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
        New Testimonial
      </h1>

      <div className="mt-8">
        <TestimonialForm action={createTestimonial} submitLabel="Create Testimonial" />
      </div>
    </div>
  )
}
