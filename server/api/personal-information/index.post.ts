export default eventHandler(async (event) => {
  const data = await readBody(event);

  const personalInformation = await useDrizzle()
    .insert(tables.personalInformation)
    .values({ ...data })
    .returning()
    .get();

  return personalInformation;
});
