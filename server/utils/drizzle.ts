import { hubDatabase } from '#imports';
import { drizzle } from 'drizzle-orm/d1';
import { schema } from '../database/schema/index';

export { and, eq, or, sql } from 'drizzle-orm';

export const tables = schema;

export function useDrizzle() {
  return drizzle(hubDatabase(), { schema, casing: 'snake_case' });
}
