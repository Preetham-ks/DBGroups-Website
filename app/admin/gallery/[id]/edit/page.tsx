import { notFound } from 'next/navigation'

import { getGalleryItemById } from '@/lib/db/queries'
import { updateGalleryItem } from '@/app/admin/gallery/actions'
import { GalleryForm } from '@/components/admin/gallery-form'

export default async function EditGalleryItemPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const itemId = Number(id)

  if (!Number.isFinite(itemId)) {
    notFound()
  }

  const item = await getGalleryItemById(itemId)

  if (!item) {
    notFound()
  }

  const boundUpdateGalleryItem = updateGalleryItem.bind(null, itemId)

  return (
    <div>
      <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
        <span className="h-px w-8 bg-primary" />
        Gallery
      </span>
      <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
        Edit Gallery Item
      </h1>

      <div className="mt-8">
        <GalleryForm
          action={boundUpdateGalleryItem}
          item={item}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  )
}
