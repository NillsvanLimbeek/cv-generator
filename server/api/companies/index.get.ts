import type { Company } from '~~/app/models/company';

export default eventHandler(async (): Promise<Company[]> => {
  const res = await useDrizzle().query.companies.findMany({
    with: {
      technologies_to_companies: {
        with: {
          technology: true,
        },
      },
      methodologies_to_companies: {
        with: {
          methodology: true,
        },
      },
    },
  });

  const companies = res.map(company => ({
    id: company.id,
    created_at: company.created_at,
    updated_at: company.updated_at,
    type: 'company' as const,

    name: company.name,
    position: company.position,
    start_date: company.start_date.getTime(),
    end_date: company.end_date?.getTime() || undefined,
    description: company.description,

    technologies: company.technologies_to_companies.map(technology => ({
      ...technology.technology,
      type: 'technology' as const,
    })),

    methodologies: company.methodologies_to_companies.map(methodology => ({
      ...methodology.methodology,
      type: 'methodology' as const,
    })),
  }));

  return companies;
});
