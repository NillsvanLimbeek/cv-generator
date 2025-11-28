import type { User } from '~/models/user';
import { m } from '~/i18n/messages';

export const USER_TRANSLATIONS: Record<string, string> = {
  full_name: m['user.full_name'](),
  email: m['user.email'](),
  phone: m['user.phone'](),
  location: m['user.location'](),
  summary: m['user.summary'](),
  linked_in: m['user.linked_in'](),
  github: m['user.github'](),
  technologies: m['user.technologies'](),
  position: m['user.position'](),
};

export const USER_FIELDS = [
  { name: 'full_name' as const, label: USER_TRANSLATIONS.full_name, type: 'text', fullWidth: false, required: true },
  { name: 'email' as const, label: USER_TRANSLATIONS.email, type: 'email', fullWidth: false, required: true },
  { name: 'phone' as const, label: USER_TRANSLATIONS.phone, type: 'tel', fullWidth: false, required: true },
  { name: 'location' as const, label: USER_TRANSLATIONS.location, type: 'text', fullWidth: false, required: true },
  { name: 'position' as const, label: USER_TRANSLATIONS.position, type: 'text', fullWidth: true, required: true },
  { name: 'summary' as const, label: USER_TRANSLATIONS.summary, type: 'textarea', fullWidth: true, required: true },
  { name: 'linked_in' as const, label: USER_TRANSLATIONS.linked_in, type: 'url', fullWidth: true, required: false },
  { name: 'github' as const, label: USER_TRANSLATIONS.github, type: 'url', fullWidth: true, required: false },
  { name: 'technologies', label: USER_TRANSLATIONS.technologies, type: 'select', fullWidth: true, required: true },
] as const;

export const USER_PREVIEW = [
  { key: 'email' as keyof User, icon: 'lucide:mail', label: USER_TRANSLATIONS.email },
  { key: 'phone' as keyof User, icon: 'lucide:phone', label: USER_TRANSLATIONS.phone },
  { key: 'location' as keyof User, icon: 'lucide:map-pin', label: USER_TRANSLATIONS.location },
  { key: 'linked_in' as keyof User, icon: 'lucide:linkedin', label: USER_TRANSLATIONS.linked_in },
  { key: 'github' as keyof User, icon: 'lucide:github', label: USER_TRANSLATIONS.github },
];
