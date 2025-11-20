export default eventHandler(async (event) => {
  const id = getRouterParam(event, 'id');

  if (!id) {
    throw createError({
      statusCode: 400,
      message: 'missing id to delete company',
    });
  }

  const company = await useDrizzle()
    .delete(tables.companies)
    .where(eq(tables.companies.id, Number(id)))
    .returning()
    .get();

  return company;
});
