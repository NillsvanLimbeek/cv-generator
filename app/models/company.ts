import * as z from 'zod';
import { MethodologySchema } from './methodolody';
import { TechnologySchema } from './technology';

export const CompanySchema = z.object({
  id: z.number(),
  created_at: z.date(),
  updated_at: z.date(),
  type: z.literal('company').default('company'),

  name: z.string(),
  position: z.string(),
  start_date: z.number(),
  end_date: z.number().optional(),
  description: z.string(),
  technologies: z.array(TechnologySchema),
  methodologies: z.array(MethodologySchema),
});

// TODO: translations
export const CreateCompanySchema = z.object({
  type: z.literal('company').default('company'),

  name: z.string({ error: 'Company name is required' }),
  position: z.string({ error: 'Position is required' }),
  start_date: z.number({ error: 'Start date is required' }),
  end_date: z.number().optional(),
  description: z.string({ error: 'Description is required' }),
  technologies: z.array(z.number()).min(1, { error: 'Technology is required' }),
  methodologies: z.array(z.number()).min(1, { error: 'Methododlogy is required' }),
});

export const UpdateCompanySchema = CreateCompanySchema.extend({
  id: z.number(),
});

export type CreateCompany = z.output<typeof CreateCompanySchema>;
export type UpdateCompany = z.output<typeof UpdateCompanySchema>;
export type Company = z.output<typeof CompanySchema>;
