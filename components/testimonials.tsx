import { Star } from 'lucide-react'

import { getTestimonials } from '@/lib/db/queries'

const TESTIMONIALS = [
  {
    quote:
      'DB Group took our vague vision and turned it into a home that genuinely takes your breath away. Every deadline was met and the craftsmanship is impeccable.',
    name: 'Priya & Arjun Mehta',
    role: 'Private Villa, Hillside',
  },
  {
    quote:
      'The most organised build we have ever commissioned. One team, one point of contact, zero stress. The interiors feel like a five-star hotel.',
    name: 'Daniel Okafor',
    role: 'Penthouse Renovation',
  },
  {
    quote:
      'From architecture to the final styling, the attention to detail was extraordinary. They truly build what you dream.',
    name: 'Sofia Romano',
    role: 'Boutique Hotel Lobby',
  },
]

export async function Testimonials() {
  const dbTestimonials = await getTestimonials()

  const items =
    dbTestimonials.length > 0
      ? dbTestimonials.map((t) => ({
          key: String(t.id),
          quote: t.quote,
          name: t.clientName,
          role: t.clientTitle ?? '',
        }))
      : TESTIMONIALS.map((t) => ({ ...t, key: t.name }))

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="max-w-2xl">
        <span className="mb-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
          <span className="h-px w-8 bg-primary" />
          Client Stories
        </span>
        <h2 className="text-balance font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
          Trusted to deliver the extraordinary
        </h2>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {items.map((t) => (
          <figure
            key={t.key}
            className="flex flex-col rounded-sm border border-border/60 bg-card p-8"
          >
            <div className="flex gap-1 text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-6 flex-1 text-pretty leading-relaxed text-foreground/90">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 border-t border-border/60 pt-5">
              <p className="font-serif text-lg text-foreground">{t.name}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {t.role}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
