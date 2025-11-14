export default eventHandler(async () => {
  const todos = await useDrizzle().query.companies.findMany();

  return todos;
});
