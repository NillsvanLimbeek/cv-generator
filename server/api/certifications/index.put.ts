export default eventHandler(async (event) => {
  const data = await readBody(event);

  if (!data.id) {
    throw createError({
      statusCode: 400,
      message: 'missing id for certification to update',
    });
  }

  const certification = await useDrizzle()
    .update(tables.certifications)
    .set({ ...data })
    .where(eq(tables.certifications.id, data.id))
    .returning()
    .get();

  return certification;
});
