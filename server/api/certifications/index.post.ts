export default eventHandler(async (event) => {
  const data = await readBody(event);

  const certification = await useDrizzle()
    .insert(tables.certifications)
    .values({ ...data })
    .returning()
    .get();

  return certification;
});
