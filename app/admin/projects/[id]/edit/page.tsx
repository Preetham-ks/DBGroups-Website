import { notFound } from 'next/navigation'

import { getProjectById } from '@/lib/db/queries'
import { updateProject } from '@/app/admin/projects/actions'
import { ProjectForm } from '@/components/admin/project-form'

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const projectId = Number(id)

  if (!Number.isFinite(projectId)) {
    notFound()
  }

  const project = await getProjectById(projectId)

  if (!project) {
    notFound()
  }

  const boundUpdateProject = updateProject.bind(null, projectId)

  return (
    <div>
      <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
        <span className="h-px w-8 bg-primary" />
        Projects
      </span>
      <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
        Edit Project
      </h1>

      <div className="mt-8">
        <ProjectForm action={boundUpdateProject} project={project} submitLabel="Save Changes" />
      </div>
    </div>
  )
}
