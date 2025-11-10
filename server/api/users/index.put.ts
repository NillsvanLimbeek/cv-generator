export default eventHandler(async (event) => {
  const data = await readBody(event);

  const personalInformation = await useDrizzle()
    .update(tables.users)
    .set({ ...data })
    .where(eq(tables.users.email, data.email))
    .returning()
    .get();

  return personalInformation;
});
