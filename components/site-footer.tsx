import Image from 'next/image'

const COLS = [
  {
    title: 'Studio',
    links: ['About', 'Process', 'Projects', 'Careers'],
  },
  {
    title: 'Services',
    links: ['Construction', 'Interior Design', 'Architecture', 'Renovation'],
  },
  {
    title: 'Connect',
    links: ['Instagram', 'LinkedIn', 'Pinterest', 'Contact'],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/db-logo.png"
                alt="DB Group — Dream & Build"
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="font-serif text-xl font-semibold text-primary">
                  DB Group
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  Dream &amp; Build
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
              A full-service construction and interior design studio. We build
              what you dream.
            </p>
          </div>

          {COLS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs uppercase tracking-[0.22em] text-primary">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#contact"
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} DB Group · Dream &amp; Build. All rights reserved.
          </p>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            We build what you dream
          </p>
        </div>
      </div>
    </footer>
  )
}
