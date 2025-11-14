export default eventHandler(async (event) => {
  const data = await readBody(event);

  if (!data.id) {
    throw createError({
      statusCode: 400,
      message: 'missing id for technology to update',
    });
  }

  const technology = await useDrizzle()
    .update(tables.technologies)
    .set({ ...data })
    .where(eq(tables.technologies.id, data.id))
    .returning()
    .get();

  return technology;
});
