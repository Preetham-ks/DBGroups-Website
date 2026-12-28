'use server'

import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { db } from '@/lib/db'
import { services } from '@/lib/db/schema'
import { requireAuth } from '@/lib/auth/require-auth'

export type ServiceFormState = {
  status: 'idle' | 'error'
  message: string
}

const initialState: ServiceFormState = { status: 'idle', message: '' }

function parseServiceForm(formData: FormData) {
  const title = String(formData.get('title') ?? '').trim()
  const slug = String(formData.get('slug') ?? '').trim()
  const description = String(formData.get('description') ?? '').trim()
  const icon = String(formData.get('icon') ?? '').trim()

  const displayOrderRaw = String(formData.get('displayOrder') ?? '0').trim()
  const parsedDisplayOrder = parseInt(displayOrderRaw, 10)
  const displayOrder = Number.isFinite(parsedDisplayOrder) ? parsedDisplayOrder : 0

  const published = formData.get('published') === 'on' ? 'true' : 'false'

  return { title, slug, description, icon, displayOrder, published }
}

export async function createService(
  _prev: ServiceFormState,
  formData: FormData,
): Promise<ServiceFormState> {
  await requireAuth()

  const { title, slug, description, icon, displayOrder, published } = parseServiceForm(formData)

  if (!title || !slug) {
    return { status: 'error', message: 'Title and slug are required.' }
  }

  try {
    await db.insert(services).values({
      title,
      slug,
      description: description || null,
      icon: icon || null,
      displayOrder,
      published,
    })
  } catch (error) {
    console.error('[admin] createService error:', error)
    return {
      status: 'error',
      message: 'Could not create the service. The slug may already be in use.',
    }
  }

  revalidatePath('/admin/services')
  revalidatePath('/')
  redirect('/admin/services')

  // Unreachable, but satisfies the return type for the compiler.
  return initialState
}

export async function updateService(
  id: number,
  _prev: ServiceFormState,
  formData: FormData,
): Promise<ServiceFormState> {
  await requireAuth()

  const { title, slug, description, icon, displayOrder, published } = parseServiceForm(formData)

  if (!title || !slug) {
    return { status: 'error', message: 'Title and slug are required.' }
  }

  try {
    await db
      .update(services)
      .set({ title, slug, description: description || null, icon: icon || null, displayOrder, published })
      .where(eq(services.id, id))
  } catch (error) {
    console.error('[admin] updateService error:', error)
    return {
      status: 'error',
      message: 'Could not update the service. The slug may already be in use.',
    }
  }

  revalidatePath('/admin/services')
  revalidatePath('/')
  redirect('/admin/services')

  // Unreachable, but satisfies the return type for the compiler.
  return initialState
}

export async function deleteService(id: number) {
  await requireAuth()

  await db.delete(services).where(eq(services.id, id))
  revalidatePath('/admin/services')
  revalidatePath('/')
}
