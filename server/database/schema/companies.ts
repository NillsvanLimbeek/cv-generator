import { sql } from 'drizzle-orm';
import { relations } from 'drizzle-orm/relations';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { methodologiesToCompanies } from './methodologies';
import { technologiesToCompanies } from './technologies';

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

export const companiesRelations = relations(companies, ({ many }) => ({
  technologies_to_companies: many(technologiesToCompanies),
  methodologies_to_companies: many(methodologiesToCompanies),
}));
