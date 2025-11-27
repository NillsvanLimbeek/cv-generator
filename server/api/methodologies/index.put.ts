export default eventHandler(async (event) => {
  const data = await readBody(event);

  if (!data.id) {
    throw createError({
      statusCode: 400,
      message: 'missing id for methodology to update',
    });
  }

  const methodology = await useDrizzle()
    .update(tables.methodologies)
    .set({ ...data })
    .where(eq(tables.methodologies.id, data.id))
    .returning()
    .get();

  return methodology;
});
