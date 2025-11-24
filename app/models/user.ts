import * as z from 'zod';
import { m } from '~/i18n/messages';
import { TechnologySchema } from './technology';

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
  position: z.string(),
  linked_in: z.string().optional().nullable(),
  github: z.string().optional().nullable(),

  technologies: z.array(TechnologySchema),
});

export const CreateUserSchema = z.object({
  type: z.literal('user').default('user'),

  full_name: z.string({ error: m['forms.is_required']({ name: m['user.full_name']() }) }),
  email: z.email({ error: iss => iss.input === undefined ? m['forms.is_required']({ name: m['user.email']() }) : m['forms.invalid_email']() }),
  phone: z.string({ error: m['forms.is_required']({ name: m['user.phone']() }) }),
  location: z.string({ error: m['forms.is_required']({ name: m['user.location']() }) }),
  position: z.string({ error: m['forms.is_required']({ name: m['user.position']() }) }),
  summary: z.string({ error: m['forms.is_required']({ name: m['user.summary']() }) }),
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
