export default eventHandler(async (event) => {
  const data = await readBody(event);

  const personalInformation = await useDrizzle().insert(tables.personalInformation).values({
    ...data,
    createdAt: new Date(),
    updatedAt: new Date(),
  }).returning().get();

  return personalInformation;
});
