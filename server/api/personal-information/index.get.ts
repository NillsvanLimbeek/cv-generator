export default eventHandler(async () => {
  const todos = await useDrizzle().select().from(tables.personalInformation).all();

  return todos;
});
