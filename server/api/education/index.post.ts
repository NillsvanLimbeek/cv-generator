import type { CreateEducation } from '~~/app/models/education';

export default defineEventHandler<{ body: CreateEducation }>(async (event) => {
  const data = await readBody(event);

  const education = await useDrizzle()
    .insert(tables.education)
    .values({
      ...data,
      start_date: new Date(data.start_date),
      end_date: data.end_date ? new Date(data.end_date) : undefined,
    })
    .returning()
    .get();

  return education;
});
