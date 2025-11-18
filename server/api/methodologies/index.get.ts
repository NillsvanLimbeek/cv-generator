export default eventHandler(async () => {
  const methodology = await useDrizzle().query.methodologies.findMany();
  return methodology;
});
