'use server'

import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { db } from '@/lib/db'
import { projects } from '@/lib/db/schema'
import { initialFormState, type FormState } from '@/lib/admin/form-state'
import { requireAuth } from '@/lib/auth/require-auth'

const VALID_TYPES = ['construction', 'interior_design', 'architecture', 'renovation'] as const

function parseProjectForm(formData: FormData) {
  const title = String(formData.get('title') ?? '').trim()
  const slug = String(formData.get('slug') ?? '').trim()
  const description = String(formData.get('description') ?? '').trim()
  const type = String(formData.get('type') ?? '').trim()
  const location = String(formData.get('location') ?? '').trim()
  const completedAtRaw = String(formData.get('completedAt') ?? '').trim()
  const coverImage = String(formData.get('coverImage') ?? '').trim()
  const published = formData.get('published') === 'on' ? 'true' : 'false'

  let completedAt: Date | null = null
  if (completedAtRaw) {
    const parsed = new Date(completedAtRaw)
    if (!Number.isNaN(parsed.getTime())) {
      completedAt = parsed
    }
  }

  return { title, slug, description, type, location, completedAt, coverImage, published }
}

export async function createProject(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAuth()

  const { title, slug, description, type, location, completedAt, coverImage, published } =
    parseProjectForm(formData)

  if (!title || !slug) {
    return { status: 'error', message: 'Title and slug are required.' }
  }

  if (!VALID_TYPES.includes(type as (typeof VALID_TYPES)[number])) {
    return { status: 'error', message: 'Please select a valid project type.' }
  }

  try {
    await db.insert(projects).values({
      title,
      slug,
      description: description || null,
      type: type as (typeof VALID_TYPES)[number],
      location: location || null,
      completedAt,
      coverImage: coverImage || null,
      published,
    })
  } catch (error) {
    console.error('[admin] createProject error:', error)
    return {
      status: 'error',
      message: 'Could not create the project. The slug may already be in use.',
    }
  }

  revalidatePath('/admin/projects')
  revalidatePath('/')
  redirect('/admin/projects')

  // Unreachable, but satisfies the return type for the compiler.
  return initialFormState
}

export async function updateProject(
  id: number,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAuth()

  const { title, slug, description, type, location, completedAt, coverImage, published } =
    parseProjectForm(formData)

  if (!title || !slug) {
    return { status: 'error', message: 'Title and slug are required.' }
  }

  if (!VALID_TYPES.includes(type as (typeof VALID_TYPES)[number])) {
    return { status: 'error', message: 'Please select a valid project type.' }
  }

  try {
    await db
      .update(projects)
      .set({
        title,
        slug,
        description: description || null,
        type: type as (typeof VALID_TYPES)[number],
        location: location || null,
        completedAt,
        coverImage: coverImage || null,
        published,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, id))
  } catch (error) {
    console.error('[admin] updateProject error:', error)
    return {
      status: 'error',
      message: 'Could not update the project. The slug may already be in use.',
    }
  }

  revalidatePath('/admin/projects')
  revalidatePath('/')
  redirect('/admin/projects')

  // Unreachable, but satisfies the return type for the compiler.
  return initialFormState
}

export async function deleteProject(id: number) {
  await requireAuth()

  await db.delete(projects).where(eq(projects.id, id))
  revalidatePath('/admin/projects')
  revalidatePath('/')
}
