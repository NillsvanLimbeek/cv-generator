export default eventHandler(async (event) => {
  const data = await readBody(event);

  const technology = await useDrizzle()
    .update(tables.technologies)
    .set({ ...data })
    .where(eq(tables.technologies.id, data.id))
    .returning()
    .get();

  return technology;
});
