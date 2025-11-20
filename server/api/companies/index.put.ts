import type { UpdateCompany } from '~~/app/models/company';
import { eq } from 'drizzle-orm';
import { methodologiesToCompanies } from '~~/server/database/schema/methodologies';
import { technologiesToCompanies } from '~~/server/database/schema/technologies';

export default defineEventHandler<{ body: UpdateCompany }>(async (event) => {
  const data = await readBody(event);

  if (!data.id) {
    throw createError({
      statusCode: 400,
      message: 'missing id for company to update',
    });
  }

  const company = await useDrizzle()
    .update(tables.companies)
    .set({
      ...data,
      start_date: new Date(data.start_date),
      end_date: data.end_date ? new Date(data.end_date) : undefined,
    })
    .where(eq(tables.companies.id, data.id))
    .returning()
    .get();

  await useDrizzle()
    .delete(technologiesToCompanies)
    .where(eq(technologiesToCompanies.company_id, data.id));

  await useDrizzle().insert(technologiesToCompanies).values(
    data.technologies.map(tech => ({
      company_id: company.id,
      technology_id: tech,
    })),
  );

  await useDrizzle()
    .delete(methodologiesToCompanies)
    .where(eq(methodologiesToCompanies.company_id, data.id));

  await useDrizzle().insert(methodologiesToCompanies).values(
    data.methodologies.map(methodology => ({
      company_id: company.id,
      methodology_id: methodology,
    })),
  );

  return company;
});
