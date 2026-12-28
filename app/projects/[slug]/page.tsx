import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'

import { getProjectBySlug } from '@/lib/db/queries'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

const CATEGORY_LABELS: Record<string, string> = {
  construction: 'Construction',
  interior_design: 'Interior Design',
  architecture: 'Architecture',
  renovation: 'Renovation',
}

type Props = {
  params: Promise<{ slug: string }>
}

// ─── Dynamic metadata ─────────────────────────────────────────────────────────

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  if (!project) {
    return { title: 'Project Not Found — DB Group' }
  }

  return {
    title: `${project.title} — DB Group`,
    description:
      project.description ??
      `${project.title} — a ${CATEGORY_LABELS[project.type] ?? project.type} project by DB Group.`,
  }
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params
  const project = await getProjectBySlug(slug)

  // Returns 404 for non-existent OR unpublished slugs.
  if (!project) {
    notFound()
  }

  const typeLabel = CATEGORY_LABELS[project.type] ?? project.type

  const completedLabel = project.completedAt
    ? new Date(project.completedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
      })
    : null

  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative h-[65vh] min-h-96 w-full overflow-hidden">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            priority
            className="object-cover"
            unoptimized={project.coverImage.startsWith('/uploads/')}
          />
        ) : (
          <div className="h-full w-full bg-card" />
        )}

        {/* Gradient: full bleed from transparent top to solid background at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/10" />

        {/* Title block pinned to bottom of hero */}
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-12 lg:px-8">
          <span className="mb-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
            <span className="h-px w-8 bg-primary" />
            {typeLabel}
          </span>
          <h1 className="text-balance font-serif text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>
        </div>
      </section>

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">

        {/* Meta row */}
        <dl className="mb-12 grid gap-8 border-b border-border/60 pb-12 sm:grid-cols-3">
          {project.location && (
            <div>
              <dt className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Location
              </dt>
              <dd className="mt-2 font-serif text-xl text-foreground">{project.location}</dd>
            </div>
          )}

          {completedLabel && (
            <div>
              <dt className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Completed
              </dt>
              <dd className="mt-2 font-serif text-xl text-foreground">{completedLabel}</dd>
            </div>
          )}

          <div>
            <dt className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Type</dt>
            <dd className="mt-2 font-serif text-xl text-foreground">{typeLabel}</dd>
          </div>
        </dl>

        {/* Description */}
        {project.description && (
          <div className="max-w-2xl">
            <p className="text-pretty text-lg leading-relaxed text-foreground/90">
              {project.description}
            </p>
          </div>
        )}

        {/* Back link */}
        <div className="mt-16 border-t border-border/60 pt-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm tracking-wide text-primary underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all projects
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}
