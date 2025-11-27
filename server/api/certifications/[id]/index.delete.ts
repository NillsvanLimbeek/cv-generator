export default eventHandler(async (event) => {
  const id = getRouterParam(event, 'id');

  if (!id) {
    throw createError({
      statusCode: 400,
      message: 'missing id to delete certification',
    });
  }

  const certification = await useDrizzle()
    .delete(tables.certifications)
    .where(eq(tables.certifications.id, Number(id)))
    .returning()
    .get();

  return certification;
});
