import * as z from 'zod';

// TODO: translations
export const UserSchema = z.object({
  id: z.number(),
  created_at: z.date(),
  updated_at: z.date(),
  type: z.literal('user').default('user'),

  full_name: z.string({ error: 'Name is required' }),
  email: z.email({ error: iss => iss.input === undefined ? 'Email is required' : 'Invalid email' }),
  phone: z.string({ error: 'Phone is required' }),
  location: z.string({ error: 'Location is required' }),
  summary: z.string({ error: 'Personal summary is required' }),
  linked_in: z.string().optional().nullable(),
  github: z.string().optional().nullable(),
});

export const CreateUserSchema = UserSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export type CreateUser = z.output<typeof CreateUserSchema>;
export type User = z.output<typeof UserSchema>;
