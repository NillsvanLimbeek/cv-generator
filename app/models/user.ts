import * as z from 'zod';
import { TechnologySchema } from './technology';

// TODO: translations
export const UserSchema = z.object({
  id: z.number(),
  created_at: z.date(),
  updated_at: z.date(),
  type: z.literal('user').default('user'),

  full_name: z.string(),
  email: z.email(),
  phone: z.string(),
  location: z.string(),
  summary: z.string(),
  linked_in: z.string().optional().nullable(),
  github: z.string().optional().nullable(),

  technologies: z.array(TechnologySchema),
});

export const CreateUserSchema = z.object({
  type: z.literal('user').default('user'),

  full_name: z.string({ error: 'Name is required' }),
  email: z.email({ error: iss => iss.input === undefined ? 'Email is required' : 'Invalid email' }),
  phone: z.string({ error: 'Phone is required' }),
  location: z.string({ error: 'Location is required' }),
  summary: z.string({ error: 'Personal summary is required' }),
  linked_in: z.string().optional().nullable(),
  github: z.string().optional().nullable(),

  technologies: z.array(z.number()),
});

export const UpdateUserSchema = CreateUserSchema.extend({
  id: z.number(),
});

export type CreateUser = z.output<typeof CreateUserSchema>;
export type UpdateUser = z.output<typeof UpdateUserSchema>;
export type User = z.output<typeof UserSchema>;
