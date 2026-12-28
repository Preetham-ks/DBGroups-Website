import Image from 'next/image'
import Link from 'next/link'

import { getProjects } from '@/lib/db/queries'

const PROJECTS = [
  {
    title: 'The Glasshouse Residence',
    category: 'Full Build · Interior',
    image: '/images/hero-interior.png',
    span: 'lg:col-span-2 lg:row-span-2',
    ratio: 'aspect-[4/3] lg:aspect-auto',
  },
  {
    title: 'Brass & Marble Kitchen',
    category: 'Interior Design',
    image: '/images/project-kitchen.png',
    span: '',
    ratio: 'aspect-[4/3]',
  },
  {
    title: 'Skyline Master Suite',
    category: 'Interior Design',
    image: '/images/project-bedroom.png',
    span: '',
    ratio: 'aspect-[4/3]',
  },
  {
    title: 'Hillside Villa',
    category: 'Architecture · Construction',
    image: '/images/project-exterior.png',
    span: '',
    ratio: 'aspect-[4/3]',
  },
  {
    title: 'Stone Spa Bathroom',
    category: 'Renovation',
    image: '/images/project-bathroom.png',
    span: '',
    ratio: 'aspect-[4/3]',
  },
  {
    title: 'Executive Study',
    category: 'Interior Design',
    image: '/images/project-office.png',
    span: '',
    ratio: 'aspect-[4/3]',
  },
  {
    title: 'The Grand Lobby',
    category: 'Commercial Build',
    image: '/images/project-lobby.png',
    span: 'lg:col-span-2',
    ratio: 'aspect-[16/9] lg:aspect-[21/9]',
  },
]

// Positional grid pattern — 1st tile is 2×2, 7th is wide, rest are standard.
// Cycles every 7 items so any number of DB rows keeps the same visual rhythm.
const LAYOUT_PATTERN = [
  { span: 'lg:col-span-2 lg:row-span-2', ratio: 'aspect-[4/3] lg:aspect-auto' },
  { span: '', ratio: 'aspect-[4/3]' },
  { span: '', ratio: 'aspect-[4/3]' },
  { span: '', ratio: 'aspect-[4/3]' },
  { span: '', ratio: 'aspect-[4/3]' },
  { span: '', ratio: 'aspect-[4/3]' },
  { span: 'lg:col-span-2', ratio: 'aspect-[16/9] lg:aspect-[21/9]' },
]

const CATEGORY_LABELS: Record<string, string> = {
  construction: 'Construction',
  interior_design: 'Interior Design',
  architecture: 'Architecture',
  renovation: 'Renovation',
}

// Shared card interior — used by both linked and non-linked tiles.
function CardContent({
  image,
  title,
  category,
  ratio,
}: {
  image: string
  title: string
  category: string
  ratio: string
}) {
  return (
    <>
      <div className={`relative w-full ${ratio} h-full`}>
        <Image
          src={image || '/placeholder.svg'}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-primary">{category}</p>
        <h3 className="mt-1.5 font-serif text-xl text-foreground sm:text-2xl">{title}</h3>
      </div>
    </>
  )
}

export async function Portfolio() {
  const dbProjects = await getProjects()

  console.log("===== PORTFOLIO =====")
  console.log(dbProjects)

  const items =
    dbProjects.length > 0
      ? dbProjects.map((project, i) => {
          const layout = LAYOUT_PATTERN[i % LAYOUT_PATTERN.length]
          return {
            key: String(project.id),
            title: project.title,
            category: CATEGORY_LABELS[project.type] ?? project.type,
            image: project.coverImage ?? '/placeholder.svg',
            span: layout.span,
            // ratio: layout.ratio,
            ratio: dbProjects.length === 1 ? 'aspect-[4/3]' : layout.ratio,
            // Slug is available for DB projects — enables the detail page link.
            href: `/projects/${project.slug}`,
          }
        })
      : PROJECTS.map((project) => ({
          ...project,
          key: project.title,
          // Hardcoded fallback projects have no slugs — cards are not linked.
          href: null,
        }))

  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <span className="mb-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
            <span className="h-px w-8 bg-primary" />
            Selected Work
          </span>
          <h2 className="text-balance font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            Spaces we&apos;ve dreamed &amp; built
          </h2>
        </div>
        <a
          href="#contact"
          className="inline-flex w-fit items-center text-sm tracking-wide text-primary underline-offset-4 hover:underline"
        >
          Start your project →
        </a>
      </div>

      <div className="mt-12 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((project) => {
          const sharedClass = `group relative overflow-hidden rounded-sm ${project.span}`
          const content = (
            <CardContent
              image={project.image}
              title={project.title}
              category={project.category}
              ratio={project.ratio}
            />
          )

          // DB projects have a slug → wrap in Link for the detail page.
          // Hardcoded fallback projects have no slug → plain article, no navigation.
          if (project.href) {
            return (
              <Link key={project.key} href={project.href} className={sharedClass}>
                {content}
              </Link>
            )
          }

          return (
            <article key={project.key} className={sharedClass}>
              {content}
            </article>
          )
        })}
      </div>
    </section>
  )
}
