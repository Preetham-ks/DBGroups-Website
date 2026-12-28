'use server'

import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { db } from '@/lib/db'
import { leads } from '@/lib/db/schema'
import { requireAuth } from '@/lib/auth/require-auth'

export async function deleteLead(id: number) {
  await requireAuth()

  await db.delete(leads).where(eq(leads.id, id))
  revalidatePath('/admin/leads')
  redirect('/admin/leads')
}

export async function redirectToLeads() {
  await requireAuth()

  redirect('/admin/leads')
}
