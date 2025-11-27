import { sql } from 'drizzle-orm';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const education = sqliteTable('education', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().default(sql`(unixepoch())`).$onUpdate(() => new Date()),
  type: text('type').notNull(),

  name: text('name').notNull(),
  school_name: text('school_name').notNull(),
  start_date: integer('start_date', { mode: 'timestamp' }).notNull(),
  end_date: integer('end_date', { mode: 'timestamp' }),
  description: text('description').notNull(),
});
