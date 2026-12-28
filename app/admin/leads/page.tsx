import Link from 'next/link'

import { getAllLeadsForAdmin } from '@/lib/db/queries'
import { deleteLead } from '@/app/admin/leads/actions'
import { DeleteButton } from '@/components/admin/delete-button'

function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default async function AdminLeadsPage() {
  const allLeads = await getAllLeadsForAdmin()

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="mb-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary">
            <span className="h-px w-8 bg-primary" />
            Inbox
          </span>
          <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">
            Leads
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          {allLeads.length} {allLeads.length === 1 ? 'inquiry' : 'inquiries'} total
        </p>
      </div>

      <div className="mt-10 overflow-hidden rounded-sm border border-border/60">
        {allLeads.length === 0 ? (
          <p className="p-8 text-sm text-muted-foreground">
            No leads yet. Inquiries submitted via the contact form will appear here.
          </p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border/60 bg-card/40 text-xs uppercase tracking-[0.15em] text-muted-foreground">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Project type</th>
                <th className="px-6 py-3">Budget</th>
                <th className="px-6 py-3">Received</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {allLeads.map((lead) => (
                <tr key={lead.id} className="border-b border-border/60 last:border-0">
                  <td className="px-6 py-4 font-serif text-base text-foreground">
                    <Link
                      href={`/admin/leads/${lead.id}`}
                      className="transition-colors hover:text-primary"
                    >
                      {lead.name}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    <a
                      href={`mailto:${lead.email}`}
                      className="transition-colors hover:text-primary"
                    >
                      {lead.email}
                    </a>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {lead.projectType || '—'}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {lead.budget || '—'}
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {formatDate(lead.createdAt)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/leads/${lead.id}`}
                        className="rounded-sm border border-border px-3 py-1.5 text-xs tracking-wide text-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        View
                      </Link>
                      <DeleteButton
                        action={deleteLead.bind(null, lead.id)}
                        confirmMessage={`Delete lead from "${lead.name}"? This cannot be undone.`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
