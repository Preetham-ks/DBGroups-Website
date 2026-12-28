import { notFound } from 'next/navigation'

import { getServiceById } from '@/lib/db/queries'
import { updateService } from '@/app/admin/services/actions'
import { ServiceForm } from '@/components/admin/service-form'

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const serviceId = Number(id)

  if (!Number.isFinite(serviceId)) {
    notFound()
  }

  const service = await getServiceById(serviceId)

  if (!service) {
    notFound()
  }

  const boundUpdateService = updateService.bind(null, serviceId)

  return (
    <div>
      <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
        <span className="h-px w-8 bg-primary" />
        Services
      </span>
      <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
        Edit Service
      </h1>

      <div className="mt-8">
        <ServiceForm action={boundUpdateService} service={service} submitLabel="Save Changes" />
      </div>
    </div>
  )
}
