export default eventHandler(async (event) => {
  const data = await readBody(event);

  const methodology = await useDrizzle()
    .insert(tables.methodologies)
    .values({ ...data })
    .returning()
    .get();

  return methodology;
});
