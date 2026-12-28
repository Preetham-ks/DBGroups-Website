import {
  Building2,
  Sofa,
  PencilRuler,
  Hammer,
  Lightbulb,
  KeyRound,
  type LucideIcon,
} from 'lucide-react'

import { getServices } from '@/lib/db/queries'

// Maps the icon string stored in the database to its Lucide component.
// Must stay in sync with the ICON_OPTIONS list in components/admin/service-form.tsx.
// Any value not present here (including null or empty string) falls back to Building2.
const ICON_MAP: Record<string, LucideIcon> = {
  Building2,
  Sofa,
  PencilRuler,
  Hammer,
  Lightbulb,
  KeyRound,
}

const SERVICES = [
  {
    icon: Building2,
    title: 'Construction',
    description:
      'Ground-up builds and structural renovations delivered to exacting standards, on time and on budget.',
  },
  {
    icon: Sofa,
    title: 'Interior Design',
    description:
      'Bespoke interiors that balance comfort and statement — curated furniture, finishes, and lighting.',
  },
  {
    icon: PencilRuler,
    title: 'Architecture',
    description:
      'Concept-to-permit architectural design that maximises light, flow, and the potential of every site.',
  },
  {
    icon: Hammer,
    title: 'Renovation',
    description:
      'Thoughtful remodels that honour the bones of a space while elevating it for modern living.',
  },
  {
    icon: Lightbulb,
    title: 'Lighting & Styling',
    description:
      'Layered lighting schemes and final styling that bring warmth and atmosphere to finished rooms.',
  },
  {
    icon: KeyRound,
    title: 'Turnkey Delivery',
    description:
      'A single point of contact managing every trade so you receive keys to a complete, move-in-ready space.',
  },
]

export async function Services() {
  const dbServices = await getServices()

  const items =
    dbServices.length > 0
      ? dbServices.map((service) => ({
          icon: ICON_MAP[service.icon ?? ''] ?? Building2,
          title: service.title,
          description: service.description ?? '',
        }))
      : SERVICES

  return (
    <section id="services" className="border-y border-border/60 bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <span className="mb-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
            <span className="h-px w-8 bg-primary" />
            What We Do
          </span>
          <h2 className="text-balance font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            End-to-end services under one roof
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            From the first sketch to the final styling touch, our integrated
            teams handle every discipline your project demands.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service) => (
            <div
              key={service.title}
              className="group bg-background p-8 transition-colors hover:bg-card"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-6 font-serif text-2xl text-foreground">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
