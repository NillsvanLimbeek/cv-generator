import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const personalInformation = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),

  fullName: text('name').notNull(),
  email: text('email').notNull().unique(),
  phone: text('phone').notNull(),
  location: text('location').notNull(),
  summary: text('summary').notNull(),
  linkedIn: text('linkedin'),
  github: text('github'),
});
