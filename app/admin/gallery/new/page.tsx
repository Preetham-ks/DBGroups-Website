import { GalleryForm } from '@/components/admin/gallery-form'
import { createGalleryItem } from '@/app/admin/gallery/actions'

export default function NewGalleryItemPage() {
  return (
    <div>
      <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
        <span className="h-px w-8 bg-primary" />
        Gallery
      </span>
      <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
        New Gallery Item
      </h1>

      <div className="mt-8">
        <GalleryForm action={createGalleryItem} submitLabel="Create Gallery Item" />
      </div>
    </div>
  )
}
