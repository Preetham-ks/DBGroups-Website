import { cn } from '@/lib/utils'

export function StatusBadge({ published }: { published: string }) {
  const isPublished = published === 'true'

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm px-2.5 py-1 text-xs uppercase tracking-[0.12em]',
        isPublished ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground',
      )}
    >
      {isPublished ? 'Published' : 'Draft'}
    </span>
  )
}
