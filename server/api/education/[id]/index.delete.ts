export default eventHandler(async (event) => {
  const id = getRouterParam(event, 'id');

  if (!id) {
    throw createError({
      statusCode: 400,
      message: 'missing id to delete education',
    });
  }

  const education = await useDrizzle()
    .delete(tables.education)
    .where(eq(tables.education.id, Number(id)))
    .returning()
    .get();

  return education;
});
