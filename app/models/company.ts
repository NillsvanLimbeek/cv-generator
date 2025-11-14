import * as z from 'zod';

const internationalizedDateSchema = z.any()
  .refine(() => {
    return true;
  }, { message: 'Invalid date format' })
  .transform((date) => {
    if (date === null)
      return date;

    const jsDate = date.toDate ? date.toDate('UTC') : new Date(date.year, date.month - 1, date.day);
    return jsDate.getTime();
  });

// TODO: translations
export const CompanySchema = z.object({
  id: z.number(),
  created_at: z.date(),
  updated_at: z.date(),
  type: z.literal('company').default('company'),

  company_name: z.string({ error: 'Company name is required' }),
  position: z.string({ error: 'Position is required' }),
  start_date: internationalizedDateSchema,
  end_date: internationalizedDateSchema,
  description: z.string({ error: 'description is required' }),
  technologies: z.array(z.string()).min(1, { error: 'Technologies is required' }),
  methodologies: z.array(z.string()).min(1, { error: 'Methodologies is required' }),
});

export const CreateCompanySchema = CompanySchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export type CreateCompany = z.output<typeof CreateCompanySchema>;
export type Company = z.output<typeof CompanySchema>;
