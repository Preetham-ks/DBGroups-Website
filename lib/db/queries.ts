import { cache } from 'react'
import { and, asc, count, desc, eq } from 'drizzle-orm'

import { db, isDatabaseConfigured } from '@/lib/db'
import { gallery, leads, projects, services, testimonials } from '@/lib/db/schema'

async function safeQuery<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!isDatabaseConfigured) return fallback
  try {
    return await fn()
  } catch (error) {
    console.warn('[db/queries] Database unavailable — using fallback:', error)
    return fallback
  }
}

// ─── Public homepage queries ──────────────────────────────────────────────────

export async function getServices() {
  return safeQuery(
    () =>
      db
        .select()
        .from(services)
        .where(eq(services.published, 'true'))
        .orderBy(asc(services.displayOrder)),
    [],
  )
}

export async function getProjects() {
  return safeQuery(
    () =>
      db
        .select()
        .from(projects)
        .where(eq(projects.published, 'true'))
        .orderBy(asc(projects.id)),
    [],
  )
}

export async function getTestimonials() {
  return safeQuery(
    () =>
      db
        .select()
        .from(testimonials)
        .where(eq(testimonials.published, 'true'))
        .orderBy(asc(testimonials.id)),
    [],
  )
}

// ─── Public project detail page ───────────────────────────────────────────────

/**
 * Fetches a single published project by its slug for the public detail page.
 * Returns null (→ notFound()) for unpublished or non-existent slugs so that
 * draft projects cannot be accessed by guessing their URL.
 */
export const getProjectBySlug = cache(async function getProjectBySlug(slug: string) {
  return safeQuery(async () => {
    const result = await db
      .select()
      .from(projects)
      .where(and(eq(projects.slug, slug), eq(projects.published, 'true')))
    return result[0] ?? null
  }, null)
})

// ─── Admin dashboard ─────────────────────────────────────────────────────────

export async function getDashboardStats() {
  return safeQuery(
    async () => {
      const [
        totalLeadsResult,
        publishedServicesResult,
        publishedProjectsResult,
        publishedTestimonialsResult,
      ] = await Promise.all([
        db.select({ value: count() }).from(leads),
        db.select({ value: count() }).from(services).where(eq(services.published, 'true')),
        db.select({ value: count() }).from(projects).where(eq(projects.published, 'true')),
        db.select({ value: count() }).from(testimonials).where(eq(testimonials.published, 'true')),
      ])

      return {
        totalLeads: totalLeadsResult[0]?.value ?? 0,
        publishedServices: publishedServicesResult[0]?.value ?? 0,
        publishedProjects: publishedProjectsResult[0]?.value ?? 0,
        publishedTestimonials: publishedTestimonialsResult[0]?.value ?? 0,
      }
    },
    {
      totalLeads: 0,
      publishedServices: 0,
      publishedProjects: 0,
      publishedTestimonials: 0,
    },
  )
}

// ─── Admin: Services ─────────────────────────────────────────────────────────

export async function getAllServicesForAdmin() {
  return safeQuery(() => db.select().from(services).orderBy(asc(services.displayOrder)), [])
}

export async function getServiceById(id: number) {
  return safeQuery(async () => {
    const result = await db.select().from(services).where(eq(services.id, id))
    return result[0] ?? null
  }, null)
}

// ─── Admin: Projects ─────────────────────────────────────────────────────────

export async function getAllProjectsForAdmin() {
  return safeQuery(() => db.select().from(projects).orderBy(asc(projects.id)), [])
}

export async function getProjectById(id: number) {
  return safeQuery(async () => {
    const result = await db.select().from(projects).where(eq(projects.id, id))
    return result[0] ?? null
  }, null)
}

// ─── Admin: Testimonials ─────────────────────────────────────────────────────

export async function getAllTestimonialsForAdmin() {
  return safeQuery(() => db.select().from(testimonials).orderBy(asc(testimonials.id)), [])
}

export async function getTestimonialById(id: number) {
  return safeQuery(async () => {
    const result = await db.select().from(testimonials).where(eq(testimonials.id, id))
    return result[0] ?? null
  }, null)
}

// ─── Admin: Gallery ──────────────────────────────────────────────────────────

export async function getAllGalleryForAdmin() {
  return safeQuery(() => db.select().from(gallery).orderBy(asc(gallery.displayOrder)), [])
}

export async function getGalleryItemById(id: number) {
  return safeQuery(async () => {
    const result = await db.select().from(gallery).where(eq(gallery.id, id))
    return result[0] ?? null
  }, null)
}

// ─── Admin: Leads ────────────────────────────────────────────────────────────

export async function getAllLeadsForAdmin() {
  return safeQuery(() => db.select().from(leads).orderBy(desc(leads.createdAt)), [])
}

export async function getLeadById(id: number) {
  return safeQuery(async () => {
    const result = await db.select().from(leads).where(eq(leads.id, id))
    return result[0] ?? null
  }, null)
}
