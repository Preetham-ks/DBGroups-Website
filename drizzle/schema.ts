import { pgTable, serial, text, timestamp, varchar, integer, unique, pgEnum } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const projectTypeCategory = pgEnum("project_type_category", ['construction', 'interior_design', 'architecture', 'renovation'])


export const leads = pgTable("leads", {
	id: serial().primaryKey().notNull(),
	name: text().notNull(),
	email: text().notNull(),
	phone: text(),
	projectType: text("project_type"),
	budget: text(),
	message: text().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
});

export const gallery = pgTable("gallery", {
	id: serial().primaryKey().notNull(),
	title: varchar({ length: 255 }).notNull(),
	imageUrl: text("image_url").notNull(),
	category: projectTypeCategory(),
	projectId: integer("project_id"),
	displayOrder: integer("display_order").default(0).notNull(),
	published: text().default('false').notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
});

export const projects = pgTable("projects", {
	id: serial().primaryKey().notNull(),
	title: varchar({ length: 255 }).notNull(),
	slug: varchar({ length: 255 }).notNull(),
	description: text(),
	type: projectTypeCategory().notNull(),
	location: varchar({ length: 255 }),
	completedAt: timestamp("completed_at", { mode: 'string' }),
	coverImage: text("cover_image"),
	published: text().default('false').notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("projects_slug_unique").on(table.slug),
]);

export const services = pgTable("services", {
	id: serial().primaryKey().notNull(),
	title: varchar({ length: 255 }).notNull(),
	slug: varchar({ length: 255 }).notNull(),
	description: text(),
	icon: varchar({ length: 100 }),
	displayOrder: integer("display_order").default(0).notNull(),
	published: text().default('false').notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("services_slug_unique").on(table.slug),
]);

export const testimonials = pgTable("testimonials", {
	id: serial().primaryKey().notNull(),
	clientName: varchar("client_name", { length: 255 }).notNull(),
	clientTitle: varchar("client_title", { length: 255 }),
	quote: text().notNull(),
	rating: varchar({ length: 1 }).default('5'),
	projectId: integer("project_id"),
	published: text().default('false').notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
});

export const users = pgTable("users", {
	id: serial().primaryKey().notNull(),
	email: varchar({ length: 255 }).notNull(),
	name: varchar({ length: 255 }),
	passwordHash: text("password_hash").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("users_email_unique").on(table.email),
]);
