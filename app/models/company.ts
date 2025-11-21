import * as z from 'zod';
import { m } from '~/i18n/messages';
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

export const CreateCompanySchema = z.object({
  type: z.literal('company').default('company'),

  name: z.string({ error: m['forms.is_required']({ name: m['company.company_name']() }) }),
  position: z.string({ error: m['forms.is_required']({ name: m['company.position']() }) }),
  start_date: z.number({ error: m['forms.is_required']({ name: m['company.start_date']() }) }),
  end_date: z.number().optional(),
  description: z.string({ error: m['forms.is_required']({ name: m['company.description']() }) }),
  technologies: z.array(z.number()).min(1, { error: m['forms.is_required']({ name: m['company.technologies']() }) }),
  methodologies: z.array(z.number()).min(1, { error: m['forms.is_required']({ name: m['company.methodologies']() }) }),
});

export const UpdateCompanySchema = CreateCompanySchema.extend({
  id: z.number(),
});

export type CreateCompany = z.output<typeof CreateCompanySchema>;
export type UpdateCompany = z.output<typeof UpdateCompanySchema>;
export type Company = z.output<typeof CompanySchema>;
