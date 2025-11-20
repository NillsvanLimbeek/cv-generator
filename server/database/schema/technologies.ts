import { relations, sql } from 'drizzle-orm';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { companies } from './companies';
import { users } from './users';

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

export const technologiesToUsers = sqliteTable('technologies_to_users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  user_id: integer('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  technology_id: integer('technology_id')
    .notNull()
    .references(() => technologies.id, { onDelete: 'cascade' }),
});

export const technologiesToUsersRelations = relations(technologiesToUsers, ({ one }) => ({
  user: one(users, {
    fields: [technologiesToUsers.user_id],
    references: [users.id],
  }),
  technology: one(technologies, {
    fields: [technologiesToUsers.technology_id],
    references: [technologies.id],
  }),
}));

export const technologiesRelations = relations(technologies, ({ many }) => ({
  technologies_to_companies: many(technologiesToCompanies),
  technologies_to_users: many(technologiesToUsers),
}));
