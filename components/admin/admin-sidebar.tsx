'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Wrench,
  Layers,
  MessageSquareQuote,
  Image as ImageIcon,
  Inbox,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Services', href: '/admin/services', icon: Wrench },
  { label: 'Projects', href: '/admin/projects', icon: Layers },
  { label: 'Testimonials', href: '/admin/testimonials', icon: MessageSquareQuote },
  { label: 'Gallery', href: '/admin/gallery', icon: ImageIcon },
  { label: 'Leads', href: '/admin/leads', icon: Inbox },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-border/60 bg-card/40">
      <div className="flex items-center gap-3 border-b border-border/60 px-6 py-6">
        <Image
          src="/images/db-logo.png"
          alt="DB Group — Dream & Build"
          width={40}
          height={40}
          className="h-10 w-10 object-contain"
        />
        <span className="flex flex-col leading-none">
          <span className="font-serif text-base font-semibold tracking-wide text-primary">
            DB Group
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            Admin
          </span>
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-6">
        <ul className="space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/admin'
                ? pathname === '/admin'
                : pathname === link.href || pathname.startsWith(`${link.href}/`)

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm tracking-wide transition-colors',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-card hover:text-foreground',
                  )}
                >
                  <link.icon className="h-4 w-4 shrink-0" />
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="border-t border-border/60 px-6 py-5">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          We build what you dream
        </p>
      </div>
    </aside>
  )
}
