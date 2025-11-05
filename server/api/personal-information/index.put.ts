export default eventHandler(async (event) => {
  const data = await readBody(event);

  const personalInformation = await useDrizzle()
    .update(tables.personalInformation)
    .set({ ...data })
    .where(eq(tables.personalInformation.email, data.email))
    .returning()
    .get();

  return personalInformation;
});
