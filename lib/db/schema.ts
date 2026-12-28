import {
  pgTable,
  serial,
  text,
  varchar,
  integer,
  timestamp,
  pgEnum,
} from 'drizzle-orm/pg-core'

// ─── Leads ───────────────────────────────────────────────────────────────────
// Matches the EXISTING live Neon table exactly. Columns: id, name, email,
// phone, project_type, budget, message, created_at. No additional columns
// (no status, notes, updated_at, full_name, or estimated_budget) have been
// added — this must stay byte-for-byte compatible with what's already live.

export const leads = pgTable('leads', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  projectType: text('project_type'),
  budget: text('budget'),
  message: text('message').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})

export type Lead = typeof leads.$inferSelect
export type NewLead = typeof leads.$inferInsert

// ─── Project type enum (shared by projects and gallery) ──────────────────────
// Named distinctly from leads.project_type (a plain varchar column on the
// existing table) to avoid any naming ambiguity between this enum type and
// that column.

export const projectTypeEnum = pgEnum('project_type_category', [
  'construction',
  'interior_design',
  'architecture',
  'renovation',
])

// ─── Projects ────────────────────────────────────────────────────────────────
// Portfolio case studies shown in "Spaces we've dreamed & built".

export const projects = pgTable('projects', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  description: text('description'),
  type: projectTypeEnum('type').notNull(),
  location: varchar('location', { length: 255 }),
  completedAt: timestamp('completed_at'),
  coverImage: text('cover_image'),
  published: text('published').default('false').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
})

export type Project = typeof projects.$inferSelect
export type NewProject = typeof projects.$inferInsert

// ─── Testimonials ────────────────────────────────────────────────────────────
// Client quotes shown in "Trusted to deliver the extraordinary".

export const testimonials = pgTable('testimonials', {
  id: serial('id').primaryKey(),
  clientName: varchar('client_name', { length: 255 }).notNull(),
  clientTitle: varchar('client_title', { length: 255 }),
  quote: text('quote').notNull(),
  rating: varchar('rating', { length: 1 }).default('5'),
  projectId: integer('project_id'),
  published: text('published').default('false').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export type Testimonial = typeof testimonials.$inferSelect
export type NewTestimonial = typeof testimonials.$inferInsert

// ─── Admin users ─────────────────────────────────────────────────────────────
// Defined for a future auth phase. No auth logic is implemented yet.

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }),
  passwordHash: text('password_hash').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert

// ─── Gallery ─────────────────────────────────────────────────────────────────
// Individual image entries for the "Selected Work" grid, separate from
// full project case studies.

export const gallery = pgTable('gallery', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  imageUrl: text('image_url').notNull(),
  category: projectTypeEnum('category'),
  projectId: integer('project_id'),
  displayOrder: integer('display_order').default(0).notNull(),
  published: text('published').default('false').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export type GalleryItem = typeof gallery.$inferSelect
export type NewGalleryItem = typeof gallery.$inferInsert

// ─── Services ────────────────────────────────────────────────────────────────
// "What We Do" grid: Construction, Interior Design, Architecture, etc.

export const services = pgTable('services', {
  id: serial('id').primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  description: text('description'),
  icon: varchar('icon', { length: 100 }),
  displayOrder: integer('display_order').default(0).notNull(),
  published: text('published').default('false').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})

export type Service = typeof services.$inferSelect
export type NewService = typeof services.$inferInsert