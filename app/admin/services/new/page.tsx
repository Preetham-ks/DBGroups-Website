import { ServiceForm } from '@/components/admin/service-form'
import { createService } from '@/app/admin/services/actions'

export default function NewServicePage() {
  return (
    <div>
      <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
        <span className="h-px w-8 bg-primary" />
        Services
      </span>
      <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
        New Service
      </h1>

      <div className="mt-8">
        <ServiceForm action={createService} submitLabel="Create Service" />
      </div>
    </div>
  )
}
