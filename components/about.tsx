import Image from 'next/image'
import { Check } from 'lucide-react'

const POINTS = [
  'Single accountable team from concept to handover',
  'In-house architects, builders, and interior stylists',
  'Premium materials and certified craftsmanship',
  'Transparent timelines and fixed-scope budgets',
]

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
          <Image
            src="/images/about-craft.png"
            alt="DB Group designers reviewing blueprints and materials"
            fill
            className="object-cover"
          />
          <div className="absolute bottom-5 left-5 rounded-sm border border-primary/40 bg-background/85 px-5 py-4 backdrop-blur-sm">
            <p className="font-serif text-2xl text-primary">Dream &amp; Build</p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Est. 2009
            </p>
          </div>
        </div>

        <div>
          <span className="mb-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
            <span className="h-px w-8 bg-primary" />
            Who We Are
          </span>
          <h2 className="text-balance font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            A studio where engineering meets artistry
          </h2>
          <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
            DB Group is a full-service construction and interior design house. We
            partner with homeowners, developers, and brands to deliver spaces
            that are as structurally sound as they are visually unforgettable.
            Every project carries our signature: warm materials, considered
            detail, and a gold thread of craftsmanship running through it all.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-sm leading-relaxed text-foreground/90">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
