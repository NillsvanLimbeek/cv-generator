import * as z from 'zod';

export const PersonalInformationSchema = z.object({
  fullName: z.string({ error: 'Name is required' }),
  email: z.email({ error: iss => iss.input === undefined ? 'Email is required' : 'Invalid email' }),
  phone: z.string({ error: 'Phone is required' }),
  location: z.string({ error: 'Location is required' }),
  summary: z.string({ error: 'Personal summary is required' }),
  linkedIn: z.string().optional(),
  github: z.string().optional(),
});

export type PersonalInformation = z.output<typeof PersonalInformationSchema>;

export const PERSONAL_INFORMATION_FIELDS = [
  { name: 'fullName' as const, label: 'Full Name', type: 'text' },
  { name: 'email' as const, label: 'Email', type: 'email' },
  { name: 'phone' as const, label: 'Phone', type: 'tel' },
  { name: 'location' as const, label: 'Location', type: 'text' },
  { name: 'summary' as const, label: 'Summary', type: 'textarea' },
  { name: 'linkedIn' as const, label: 'LinkedIn', type: 'url' },
  { name: 'github' as const, label: 'GitHub', type: 'url' },
] as const;
