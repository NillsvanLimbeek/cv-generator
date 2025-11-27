import * as z from 'zod';
import { m } from '~/i18n/messages';

export const CertificationSchema = z.object({
  id: z.number(),
  created_at: z.date(),
  updated_at: z.date(),
  type: z.literal('certification').default('certification'),

  name: z.string(),
});

export const CreateCertificationSchema = z.object({
  type: z.literal('certification').default('certification'),

  name: z.string({ error: m['forms.is_required']({ name: m['certification.name']() }) }),
});

export const UpdateCertificationSchema = CreateCertificationSchema.extend({
  id: z.number(),
});

export type CreateCertification = z.output<typeof CreateCertificationSchema>;
export type UpdateCertification = z.output<typeof UpdateCertificationSchema>;
export type Certification = z.output<typeof CertificationSchema>;
