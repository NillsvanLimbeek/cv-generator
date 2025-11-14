export default eventHandler(async (event) => {
  const data = await readBody(event);

  const company = await useDrizzle()
    .insert(tables.companies)
    .values({
      ...data,
      start_date: new Date(data.start_date),
      end_date: new Date(data.end_date),
    })
    .returning()
    .get();

  return company;
});
