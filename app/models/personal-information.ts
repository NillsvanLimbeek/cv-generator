import * as z from 'zod';
import { m } from '~/i18n/messages';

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
  { name: 'fullName' as const, label: m['personal_information_modal.full_name'](), type: 'text' },
  { name: 'email' as const, label: m['personal_information_modal.email'](), type: 'email' },
  { name: 'phone' as const, label: m['personal_information_modal.phone'](), type: 'tel' },
  { name: 'location' as const, label: m['personal_information_modal.location'](), type: 'text' },
  { name: 'summary' as const, label: m['personal_information_modal.summary'](), type: 'textarea' },
  { name: 'linkedIn' as const, label: m['personal_information_modal.linked_in'](), type: 'url' },
  { name: 'github' as const, label: m['personal_information_modal.github'](), type: 'url' },
] as const;
