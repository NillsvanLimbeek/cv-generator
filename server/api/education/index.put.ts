import type { UpdateEducation } from '~/models/education';

export default defineEventHandler<{ body: UpdateEducation }>(async (event) => {
  const data = await readBody(event);

  if (!data.id) {
    throw createError({
      statusCode: 400,
      message: 'missing id for education to update',
    });
  }

  const methodology = await useDrizzle()
    .update(tables.education)
    .set(
      {
        ...data,
        start_date: new Date(data.start_date),
        end_date: data.end_date ? new Date(data.end_date) : undefined,
      },
    )
    .where(eq(tables.education.id, data.id))
    .returning()
    .get();

  return methodology;
});
