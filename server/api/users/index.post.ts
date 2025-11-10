export default eventHandler(async (event) => {
  const data = await readBody(event);

  const personalInformation = await useDrizzle()
    .insert(tables.users)
    .values({ ...data })
    .returning()
    .get();

  return personalInformation;
});
