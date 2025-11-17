import * as z from 'zod';

export const MethodologySchema = z.object({
  id: z.number(),
  created_at: z.date(),
  updated_at: z.date(),
  type: z.literal('methodology').default('methodology'),

  name: z.string({ error: 'Name is required' }),
});

export const CreateMethodologySchema = MethodologySchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export const UpdateMethodologySchema = MethodologySchema.omit({
  created_at: true,
  updated_at: true,
});

export type CreateMethodology = z.output<typeof CreateMethodologySchema>;
export type UpdateMethodology = z.output<typeof UpdateMethodologySchema>;
export type Methodology = z.output<typeof MethodologySchema>;
