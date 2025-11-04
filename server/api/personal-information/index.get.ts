export default eventHandler(async () => {
  const todos = await useDrizzle().query.personalInformation.findFirst();

  return todos;
});
