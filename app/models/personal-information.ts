import * as z from 'zod';

// TODO: translations
export const PersonalInformationSchema = z.object({
  id: z.string(),
  created_at: z.date(),
  updated_at: z.date(),
  full_name: z.string({ error: 'Name is required' }),
  email: z.email({ error: iss => iss.input === undefined ? 'Email is required' : 'Invalid email' }),
  phone: z.string({ error: 'Phone is required' }),
  location: z.string({ error: 'Location is required' }),
  summary: z.string({ error: 'Personal summary is required' }),
  linked_in: z.string().optional(),
  github: z.string().optional(),
});

export type CreatePersonalInformation = Omit<PersonalInformation, 'id' | 'createdAt' | 'updatedAt'>;
export type PersonalInformation = z.output<typeof PersonalInformationSchema>;
