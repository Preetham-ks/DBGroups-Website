import { getDashboardStats } from '@/lib/db/queries'

const FALLBACK_STATS = {
  totalLeads: '--',
  publishedServices: '--',
  publishedProjects: '--',
  publishedTestimonials: '--',
}

export default async function AdminDashboardPage() {
  let stats: {
    totalLeads: number | string
    publishedServices: number | string
    publishedProjects: number | string
    publishedTestimonials: number | string
  }

  try {
    stats = await getDashboardStats()
  } catch (error) {
    console.error('[admin] getDashboardStats error:', error)
    stats = FALLBACK_STATS
  }

  const STATS = [
    { label: 'Total Leads', value: stats.totalLeads },
    { label: 'Published Services', value: stats.publishedServices },
    { label: 'Published Projects', value: stats.publishedProjects },
    { label: 'Published Testimonials', value: stats.publishedTestimonials },
  ]

  return (
    <div>
      <span className="mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
        <span className="h-px w-8 bg-primary" />
        Overview
      </span>
      <h1 className="text-balance font-serif text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
        Dashboard
      </h1>
      <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">
        A quick snapshot of your website content. Live counts will appear here
        once connected to the database.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-sm border border-border/60 bg-card p-6"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {stat.label}
            </p>
            <p className="mt-3 font-serif text-3xl text-primary">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
