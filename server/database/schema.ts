import { relations, sql } from 'drizzle-orm';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`).$onUpdate(() => new Date()),
  type: text('type').notNull(),

  full_name: text('name').notNull(),
  email: text('email').notNull().unique(),
  phone: text('phone').notNull(),
  location: text('location').notNull(),
  summary: text('summary').notNull(),
  linked_in: text('linkedin'),
  github: text('github'),
});

export const companies = sqliteTable('companies', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`).$onUpdate(() => new Date()),
  type: text('type').notNull(),

  name: text('name').notNull().unique(),
  position: text('position').notNull(),
  start_date: integer('start_date', { mode: 'timestamp' }).notNull(),
  end_date: integer('end_date', { mode: 'timestamp' }),
  description: text('description').notNull(),
});

export const technologies = sqliteTable('technologies', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`).$onUpdate(() => new Date()),
  type: text('type').notNull(),

  name: text('name').notNull().unique().notNull(),
});

export const technologiesToCompanies = sqliteTable('technologies_to_companies', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  company_id: integer('company_id')
    .notNull()
    .references(() => companies.id, { onDelete: 'cascade' }),
  technology_id: integer('technology_id')
    .notNull()
    .references(() => technologies.id, { onDelete: 'cascade' }),
});

export const companiesRelations = relations(companies, ({ many }) => ({
  technologies_to_companies: many(technologiesToCompanies),
}));

export const technologiesRelations = relations(technologies, ({ many }) => ({
  technologies_to_companies: many(technologiesToCompanies),
}));

export const technologiesToCompaniesRelations = relations(technologiesToCompanies, ({ one }) => ({
  company: one(companies, {
    fields: [technologiesToCompanies.company_id],
    references: [companies.id],
  }),
  technology: one(technologies, {
    fields: [technologiesToCompanies.technology_id],
    references: [technologies.id],
  }),
}));
