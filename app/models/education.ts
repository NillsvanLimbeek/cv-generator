import * as z from 'zod';
import { m } from '~/i18n/messages';

export const EducationSchema = z.object({
  id: z.number(),
  created_at: z.date(),
  updated_at: z.date(),
  type: z.literal('education').default('education'),

  name: z.string(),
  school_name: z.string(),
  start_date: z.number(),
  end_date: z.number().optional(),
  description: z.string(),
});

export const CreateEducationSchema = z.object({
  type: z.literal('education').default('education'),

  name: z.string({ error: m['forms.is_required']({ name: m['education.name']() }) }),
  school_name: z.string({ error: m['forms.is_required']({ name: m['education.school_name']() }) }),
  start_date: z.number({ error: m['forms.is_required']({ name: m['education.start_date']() }) }),
  end_date: z.number().optional(),
  description: z.string({ error: m['forms.is_required']({ name: m['education.description']() }) }),
});

export const UpdateEducationSchema = CreateEducationSchema.extend({
  id: z.number(),
});

export type CreateEducation = z.output<typeof CreateEducationSchema>;
export type UpdateEducation = z.output<typeof UpdateEducationSchema>;
export type Education = z.output<typeof EducationSchema>;
