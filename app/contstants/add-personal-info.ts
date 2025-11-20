import type { User } from '~/models/user';
import { m } from '~/i18n/messages';

export const PERSONAL_TRANSLATIONS: Record<string, string> = {
  full_name: m['personal_information.full_name'](),
  email: m['personal_information.email'](),
  phone: m['personal_information.phone'](),
  location: m['personal_information.location'](),
  summary: m['personal_information.summary'](),
  linked_in: m['personal_information.linked_in'](),
  github: m['personal_information.github'](),
  technologies: m['personal_information.technologies'](),
};

export const PERSONAL_INFORMATION_FIELDS = [
  { name: 'full_name' as const, label: PERSONAL_TRANSLATIONS.full_name, type: 'text', fullWidth: false },
  { name: 'email' as const, label: PERSONAL_TRANSLATIONS.email, type: 'email', fullWidth: false },
  { name: 'phone' as const, label: PERSONAL_TRANSLATIONS.phone, type: 'tel', fullWidth: false },
  { name: 'location' as const, label: PERSONAL_TRANSLATIONS.location, type: 'text', fullWidth: false },
  { name: 'summary' as const, label: PERSONAL_TRANSLATIONS.summary, type: 'textarea', fullWidth: true },
  { name: 'linked_in' as const, label: PERSONAL_TRANSLATIONS.linked_in, type: 'url', fullWidth: true },
  { name: 'github' as const, label: PERSONAL_TRANSLATIONS.github, type: 'url', fullWidth: true },
  { name: 'technologies', label: PERSONAL_TRANSLATIONS.technologies, type: 'select', fullWidth: true },
] as const;

export const PERSONAL_INFORMATION_PREVIEW = [
  { key: 'email' as keyof User, icon: 'lucide:mail', label: PERSONAL_TRANSLATIONS.email },
  { key: 'phone' as keyof User, icon: 'lucide:phone', label: PERSONAL_TRANSLATIONS.phone },
  { key: 'location' as keyof User, icon: 'lucide:map-pin', label: PERSONAL_TRANSLATIONS.location },
  { key: 'linked_in' as keyof User, icon: 'lucide:linkedin', label: PERSONAL_TRANSLATIONS.linked_in },
  { key: 'github' as keyof User, icon: 'lucide:github', label: PERSONAL_TRANSLATIONS.github },
];
