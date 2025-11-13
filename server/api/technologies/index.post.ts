export default eventHandler(async (event) => {
  const data = await readBody(event);

  const technology = await useDrizzle()
    .insert(tables.technologies)
    .values({ ...data })
    .returning()
    .get();

  return technology;
});
