'use server'

import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { db } from '@/lib/db'
import { gallery } from '@/lib/db/schema'
import { initialFormState, type FormState } from '@/lib/admin/form-state'
import { requireAuth } from '@/lib/auth/require-auth'

const VALID_CATEGORIES = ['construction', 'interior_design', 'architecture', 'renovation'] as const

function parseGalleryForm(formData: FormData) {
  const title = String(formData.get('title') ?? '').trim()
  const imageUrl = String(formData.get('imageUrl') ?? '').trim()
  const category = String(formData.get('category') ?? '').trim()

  const displayOrderRaw = String(formData.get('displayOrder') ?? '0').trim()
  const parsedDisplayOrder = parseInt(displayOrderRaw, 10)
  const displayOrder = Number.isFinite(parsedDisplayOrder) ? parsedDisplayOrder : 0

  const published = formData.get('published') === 'on' ? 'true' : 'false'

  return { title, imageUrl, category, displayOrder, published }
}

export async function createGalleryItem(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAuth()

  const { title, imageUrl, category, displayOrder, published } = parseGalleryForm(formData)

  if (!title || !imageUrl) {
    return { status: 'error', message: 'Title and image URL are required.' }
  }

  const resolvedCategory =
    VALID_CATEGORIES.includes(category as (typeof VALID_CATEGORIES)[number])
      ? (category as (typeof VALID_CATEGORIES)[number])
      : null

  try {
    await db.insert(gallery).values({
      title,
      imageUrl,
      category: resolvedCategory,
      displayOrder,
      published,
    })
  } catch (error) {
    console.error('[admin] createGalleryItem error:', error)
    return { status: 'error', message: 'Could not create the gallery item. Please try again.' }
  }

  revalidatePath('/admin/gallery')
  revalidatePath('/')
  redirect('/admin/gallery')

  return initialFormState
}

export async function updateGalleryItem(
  id: number,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAuth()

  const { title, imageUrl, category, displayOrder, published } = parseGalleryForm(formData)

  if (!title || !imageUrl) {
    return { status: 'error', message: 'Title and image URL are required.' }
  }

  const resolvedCategory =
    VALID_CATEGORIES.includes(category as (typeof VALID_CATEGORIES)[number])
      ? (category as (typeof VALID_CATEGORIES)[number])
      : null

  try {
    await db
      .update(gallery)
      .set({
        title,
        imageUrl,
        category: resolvedCategory,
        displayOrder,
        published,
      })
      .where(eq(gallery.id, id))
  } catch (error) {
    console.error('[admin] updateGalleryItem error:', error)
    return { status: 'error', message: 'Could not update the gallery item. Please try again.' }
  }

  revalidatePath('/admin/gallery')
  revalidatePath('/')
  redirect('/admin/gallery')

  return initialFormState
}

export async function deleteGalleryItem(id: number) {
  await requireAuth()

  await db.delete(gallery).where(eq(gallery.id, id))
  revalidatePath('/admin/gallery')
  revalidatePath('/')
}
