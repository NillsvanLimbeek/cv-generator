import * as z from 'zod';
import { MethodologySchema } from './methodolody';
import { TechnologySchema } from './technology';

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

export const CompanySchema = z.object({
  id: z.number(),
  created_at: z.date(),
  updated_at: z.date(),
  type: z.literal('company').default('company'),

  name: z.string(),
  position: z.string(),
  start_date: z.date(),
  end_date: z.date().optional(),
  description: z.string(),
  technologies: z.array(TechnologySchema),
  methodologies: z.array(MethodologySchema),
});

// TODO: translations
export const CreateCompanySchema = z.object({
  type: z.literal('company').default('company'),

  name: z.string({ error: 'Company name is required' }),
  position: z.string({ error: 'Position is required' }),
  start_date: internationalizedDateSchema,
  end_date: internationalizedDateSchema.optional(),
  description: z.string({ error: 'description is required' }),
  technologies: z.array(z.number()),
  methodologies: z.array(z.number()),
});

export type CreateCompany = z.output<typeof CreateCompanySchema>;
export type Company = z.output<typeof CompanySchema>;
