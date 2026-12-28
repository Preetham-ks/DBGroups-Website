import { ProjectForm } from '@/components/admin/project-form'
import { createProject } from '@/app/admin/projects/actions'

export default function NewProjectPage() {
  return (
    <div>
      <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
        <span className="h-px w-8 bg-primary" />
        Projects
      </span>
      <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
        New Project
      </h1>

      <div className="mt-8">
        <ProjectForm action={createProject} submitLabel="Create Project" />
      </div>
    </div>
  )
}
