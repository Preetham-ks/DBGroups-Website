import Link from 'next/link'
import { ArrowUpRight, LogOut } from 'lucide-react'

export function AdminHeader() {
  return (
    <header className="flex h-20 shrink-0 items-center justify-between border-b border-border/60 bg-background px-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-primary">Admin</p>
        <p className="mt-0.5 font-serif text-lg text-foreground">Content Management</p>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2 text-sm tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          View Live Site
          <ArrowUpRight className="h-4 w-4" />
        </Link>

        <a
          href="/admin/logout"
          className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2 text-sm tracking-wide text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </a>
      </div>
    </header>
  )
}
