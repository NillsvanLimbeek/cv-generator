import * as z from 'zod';

export const TechnologySchema = z.object({
  id: z.number(),
  created_at: z.date(),
  updated_at: z.date(),
  type: z.literal('technology').default('technology'),

  name: z.string({ error: 'Name is required' }),
});

export const CreateTechnologySchema = TechnologySchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export const UpdateTechnologySchema = TechnologySchema.omit({
  created_at: true,
  updated_at: true,
});

export type CreateTechnology = z.output<typeof CreateTechnologySchema>;
export type UpdateTechnology = z.output<typeof UpdateTechnologySchema>;
export type Technology = z.output<typeof TechnologySchema>;
