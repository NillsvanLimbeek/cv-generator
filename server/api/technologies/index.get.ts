export default eventHandler(async () => {
  const technologies = await useDrizzle().query.technologies.findMany();
  return technologies;
});
