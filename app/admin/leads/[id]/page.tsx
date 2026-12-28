import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Mail, Phone, Calendar, Briefcase, DollarSign } from 'lucide-react'

import { getLeadById } from '@/lib/db/queries'
import { deleteLead } from '@/app/admin/leads/actions'
import { DeleteButton } from '@/components/admin/delete-button'

function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function MetaRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType
  label: string
  value: string | null | undefined
  href?: string
}) {
  if (!value) return null

  return (
    <div className="flex items-start gap-4 py-4">
      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
        {href ? (
          <a href={href} className="mt-0.5 text-foreground transition-colors hover:text-primary">
            {value}
          </a>
        ) : (
          <p className="mt-0.5 text-foreground">{value}</p>
        )}
      </div>
    </div>
  )
}

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const leadId = Number(id)

  if (!Number.isFinite(leadId)) {
    notFound()
  }

  const lead = await getLeadById(leadId)

  if (!lead) {
    notFound()
  }

  return (
    <div>
      <Link
        href="/admin/leads"
        className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Leads
      </Link>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
            <span className="h-px w-8 bg-primary" />
            Inquiry
          </span>
          <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
            {lead.name}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Received {formatDate(lead.createdAt)}
          </p>
        </div>
        <DeleteButton
          action={deleteLead.bind(null, lead.id)}
          confirmMessage={`Delete lead from "${lead.name}"? This cannot be undone.`}
        />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.6fr]">
        {/* Contact details */}
        <div className="rounded-sm border border-border/60 bg-card px-6">
          <h2 className="border-b border-border/60 py-4 text-xs uppercase tracking-[0.22em] text-primary">
            Contact Details
          </h2>
          <div className="divide-y divide-border/60">
            <MetaRow icon={Mail} label="Email" value={lead.email} href={`mailto:${lead.email}`} />
            <MetaRow icon={Phone} label="Phone" value={lead.phone} href={lead.phone ? `tel:${lead.phone}` : undefined} />
            <MetaRow icon={Briefcase} label="Project type" value={lead.projectType} />
            <MetaRow icon={DollarSign} label="Budget" value={lead.budget} />
            <MetaRow icon={Calendar} label="Received" value={formatDate(lead.createdAt)} />
          </div>
        </div>

        {/* Message */}
        <div className="rounded-sm border border-border/60 bg-card p-6">
          <h2 className="mb-4 text-xs uppercase tracking-[0.22em] text-primary">
            Project Details
          </h2>
          <p className="whitespace-pre-wrap text-pretty leading-relaxed text-foreground/90">
            {lead.message}
          </p>

          <div className="mt-8 border-t border-border/60 pt-6">
            <p className="mb-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Quick reply
            </p>
            <a
              href={`mailto:${lead.email}?subject=Re: Your DB Group Inquiry`}
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-medium tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              Reply via Email
            </a>
          </div>

          <div className="mt-4 rounded-sm border border-border/60 bg-background p-4">
            <p className="text-xs leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">Note:</span> Lead status tracking
              (Contacted / Pending) requires a schema update to add a{' '}
              <code className="rounded bg-muted px-1 py-0.5 text-[11px]">status</code> column to
              the <code className="rounded bg-muted px-1 py-0.5 text-[11px]">leads</code> table.
              This can be added in a future migration.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
