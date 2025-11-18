import type { CreateCompany } from '~~/app/models/company';
import { technologiesToCompanies } from '~~/server/database/schema/technologies';

export default defineEventHandler<{ body: CreateCompany }>(async (event) => {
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

  await useDrizzle().insert(technologiesToCompanies).values(
    data.technologies.map(tech => ({
      company_id: company.id,
      technology_id: tech,
    })),
  );

  return company;
});
