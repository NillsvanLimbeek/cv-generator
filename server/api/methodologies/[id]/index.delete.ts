export default eventHandler(async (event) => {
  const id = getRouterParam(event, 'id');

  if (!id) {
    throw createError({
      statusCode: 400,
      message: 'missing id to delete methodology',
    });
  }

  const technology = await useDrizzle()
    .delete(tables.methodologies)
    .where(eq(tables.methodologies.id, Number(id)))
    .returning()
    .get();

  return technology;
});
