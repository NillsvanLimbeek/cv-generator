import { relations, sql } from 'drizzle-orm';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { companies } from './companies';

export const methodologies = sqliteTable('methodologies', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`).$onUpdate(() => new Date()),
  type: text('type').notNull(),

  name: text('name').notNull().unique().notNull(),
});

export const methodologiesToCompanies = sqliteTable('methodologies_to_companies', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  company_id: integer('company_id')
    .notNull()
    .references(() => companies.id, { onDelete: 'cascade' }),
  methodology_id: integer('methodology_id')
    .notNull()
    .references(() => methodologies.id, { onDelete: 'cascade' }),
});

export const methodologiesRelations = relations(methodologies, ({ many }) => ({
  methodologies_to_companies: many(methodologiesToCompanies),
}));

export const methodologiesToCompaniesRelations = relations(methodologiesToCompanies, ({ one }) => ({
  company: one(companies, {
    fields: [methodologiesToCompanies.company_id],
    references: [companies.id],
  }),
  methodology: one(methodologies, {
    fields: [methodologiesToCompanies.methodology_id],
    references: [methodologies.id],
  }),
}));
