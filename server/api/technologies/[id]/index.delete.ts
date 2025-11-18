export default eventHandler(async (event) => {
  const id = getRouterParam(event, 'id');

  if (!id) {
    throw createError({
      statusCode: 400,
      message: 'missing id to delete technology',
    });
  }

  const technology = await useDrizzle()
    .delete(tables.technologies)
    .where(eq(tables.technologies.id, Number(id)))
    .returning()
    .get();

  return technology;
});
