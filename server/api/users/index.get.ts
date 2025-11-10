export default eventHandler(async () => {
  const todos = await useDrizzle().query.users.findFirst();

  return todos;
});
