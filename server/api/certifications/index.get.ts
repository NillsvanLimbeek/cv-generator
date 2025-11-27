export default eventHandler(async () => {
  const certifications = useDrizzle().query.certifications.findMany();
  return certifications;
});
