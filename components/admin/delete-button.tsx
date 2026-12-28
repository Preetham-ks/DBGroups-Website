'use client'

import { useTransition } from 'react'
import { Trash2 } from 'lucide-react'

export function DeleteButton({
  action,
  confirmMessage = 'Are you sure you want to delete this item? This cannot be undone.',
}: {
  action: () => Promise<void>
  confirmMessage?: string
}) {
  const [isPending, startTransition] = useTransition()

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => {
        if (window.confirm(confirmMessage)) {
          startTransition(() => {
            action()
          })
        }
      }}
      className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-1.5 text-xs tracking-wide text-muted-foreground transition-colors hover:border-destructive hover:text-destructive disabled:opacity-60"
    >
      <Trash2 className="h-3.5 w-3.5" />
      {isPending ? 'Deleting…' : 'Delete'}
    </button>
  )
}
