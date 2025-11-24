import { relations, sql } from 'drizzle-orm';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { technologiesToUsers } from './technologies';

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
  position: text('position').notNull(),
  linked_in: text('linkedin'),
  github: text('github'),
});

export const usersRelations = relations(users, ({ many }) => ({
  technologies_to_users: many(technologiesToUsers),
}));
