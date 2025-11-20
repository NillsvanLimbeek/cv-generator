import type { CreateCompany } from '~~/app/models/company';
import { methodologiesToCompanies } from '~~/server/database/schema/methodologies';
import { technologiesToCompanies } from '~~/server/database/schema/technologies';

export default defineEventHandler<{ body: CreateCompany }>(async (event) => {
  const data = await readBody(event);

  const company = await useDrizzle()
    .insert(tables.companies)
    .values({
      ...data,
      start_date: new Date(data.start_date),
      end_date: data.end_date ? new Date(data.end_date) : undefined,
    })
    .returning()
    .get();

  await useDrizzle().insert(technologiesToCompanies).values(
    data.technologies.map(tech => ({
      company_id: company.id,
      technology_id: tech,
    })),
  );

  await useDrizzle().insert(methodologiesToCompanies).values(
    data.methodologies.map(methodology => ({
      company_id: company.id,
      methodology_id: methodology,
    })),
  );

  return company;
});
