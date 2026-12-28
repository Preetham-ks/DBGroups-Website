import Image from 'next/image'
import { ArrowDownRight } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <Image
        src="/images/hero-interior.png"
        alt="Luxury interior crafted by DB Group"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/55 to-background" />
      <div className="absolute inset-0 bg-background/30" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pt-28 pb-16 lg:px-8">
        <span className="mb-6 inline-flex w-fit items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
          <span className="h-px w-8 bg-primary" />
          Construction &amp; Interior Design
        </span>

        <h1 className="max-w-4xl text-balance font-serif text-5xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-8xl">
          We build what you dream
        </h1>

        <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          DB Group transforms bold ideas into living, breathing spaces — from
          ground-up construction to bespoke interiors finished in warmth, light,
          and gold-standard craftsmanship.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-8 py-4 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
          >
            Book a Consultation
            <ArrowDownRight className="h-4 w-4" />
          </a>
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-sm border border-border px-8 py-4 text-sm font-medium tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            View Our Work
          </a>
        </div>

        <dl className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-border/60 pt-8">
          {[
            { value: '15+', label: 'Years of mastery' },
            { value: '240', label: 'Projects delivered' },
            { value: '98%', label: 'Client referrals' },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="font-serif text-3xl text-primary sm:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
