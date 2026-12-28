'use server'

import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { db } from '@/lib/db'
import { testimonials } from '@/lib/db/schema'
import { initialFormState, type FormState } from '@/lib/admin/form-state'
import { requireAuth } from '@/lib/auth/require-auth'

function parseTestimonialForm(formData: FormData) {
  const clientName = String(formData.get('clientName') ?? '').trim()
  const clientTitle = String(formData.get('clientTitle') ?? '').trim()
  const quote = String(formData.get('quote') ?? '').trim()
  const rating = String(formData.get('rating') ?? '5').trim()
  const published = formData.get('published') === 'on' ? 'true' : 'false'

  return { clientName, clientTitle, quote, rating, published }
}

export async function createTestimonial(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAuth()

  const { clientName, clientTitle, quote, rating, published } = parseTestimonialForm(formData)

  if (!clientName || !quote) {
    return { status: 'error', message: 'Client name and quote are required.' }
  }

  try {
    await db.insert(testimonials).values({
      clientName,
      clientTitle: clientTitle || null,
      quote,
      rating: rating || '5',
      published,
    })
  } catch (error) {
    console.error('[admin] createTestimonial error:', error)
    return { status: 'error', message: 'Could not create the testimonial. Please try again.' }
  }

  revalidatePath('/admin/testimonials')
  revalidatePath('/')
  redirect('/admin/testimonials')

  return initialFormState
}

export async function updateTestimonial(
  id: number,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAuth()

  const { clientName, clientTitle, quote, rating, published } = parseTestimonialForm(formData)

  if (!clientName || !quote) {
    return { status: 'error', message: 'Client name and quote are required.' }
  }

  try {
    await db
      .update(testimonials)
      .set({
        clientName,
        clientTitle: clientTitle || null,
        quote,
        rating: rating || '5',
        published,
      })
      .where(eq(testimonials.id, id))
  } catch (error) {
    console.error('[admin] updateTestimonial error:', error)
    return { status: 'error', message: 'Could not update the testimonial. Please try again.' }
  }

  revalidatePath('/admin/testimonials')
  revalidatePath('/')
  redirect('/admin/testimonials')

  return initialFormState
}

export async function deleteTestimonial(id: number) {
  await requireAuth()

  await db.delete(testimonials).where(eq(testimonials.id, id))
  revalidatePath('/admin/testimonials')
  revalidatePath('/')
}
