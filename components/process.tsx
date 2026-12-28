const STEPS = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We listen to your vision, assess the site, and define scope, budget, and timeline with total transparency.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Our architects and stylists craft concepts, 3D visuals, and material palettes until every detail feels right.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'A dedicated team executes construction and fit-out with rigorous quality control and weekly updates.',
  },
  {
    number: '04',
    title: 'Handover',
    description:
      'We style, snag, and hand over a flawless, move-in-ready space — then stay on call for aftercare.',
  },
]

export function Process() {
  return (
    <section id="process" className="border-y border-border/60 bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <span className="mb-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
            <span className="h-px w-8 bg-primary" />
            How We Work
          </span>
          <h2 className="text-balance font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            A clear path from dream to door
          </h2>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-sm border border-border/60 bg-border/60 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.number} className="bg-background p-8">
              <span className="font-serif text-5xl text-primary/30">
                {step.number}
              </span>
              <h3 className="mt-4 font-serif text-2xl text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
