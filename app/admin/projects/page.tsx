import Link from 'next/link'
import { Plus } from 'lucide-react'

import { getAllProjectsForAdmin } from '@/lib/db/queries'
import { deleteProject } from '@/app/admin/projects/actions'
import { StatusBadge } from '@/components/admin/status-badge'
import { DeleteButton } from '@/components/admin/delete-button'

const TYPE_LABELS: Record<string, string> = {
  construction: 'Construction',
  interior_design: 'Interior Design',
  architecture: 'Architecture',
  renovation: 'Renovation',
}

export default async function AdminProjectsPage() {
  const allProjects = await getAllProjectsForAdmin()

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
            <span className="h-px w-8 bg-primary" />
            Content
          </span>
          <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
            Projects
          </h1>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          New Project
        </Link>
      </div>

      <div className="mt-10 overflow-hidden rounded-sm border border-border/60">
        {allProjects.length === 0 ? (
          <p className="p-8 text-sm text-muted-foreground">
            No projects yet. Create your first one.
          </p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border/60 bg-card/40 text-xs uppercase tracking-[0.15em] text-muted-foreground">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Location</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {allProjects.map((project) => (
                <tr key={project.id} className="border-b border-border/60 last:border-0">
                  <td className="px-6 py-4 font-serif text-base text-foreground">
                    {project.title}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {TYPE_LABELS[project.type] ?? project.type}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {project.location || '—'}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge published={project.published} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/projects/${project.id}/edit`}
                        className="rounded-sm border border-border px-3 py-1.5 text-xs tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        Edit
                      </Link>
                      <DeleteButton
                        action={deleteProject.bind(null, project.id)}
                        confirmMessage={`Delete "${project.title}"? This cannot be undone.`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
