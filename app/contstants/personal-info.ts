import { m } from '~/i18n/messages';

export const PERSONAL_TRANSLATIONS: Record<string, string> = {
  full_name: m['personal_information.full_name'](),
  email: m['personal_information.email'](),
  phone: m['personal_information.phone'](),
  location: m['personal_information.location'](),
  summary: m['personal_information.summary'](),
  linked_in: m['personal_information.linked_in'](),
  github: m['personal_information.github'](),
};

export const PERSONAL_INFORMATION_FIELDS = [
  { name: 'full_name' as const, label: PERSONAL_TRANSLATIONS.full_name, type: 'text' },
  { name: 'email' as const, label: PERSONAL_TRANSLATIONS.email, type: 'email' },
  { name: 'phone' as const, label: PERSONAL_TRANSLATIONS.phone, type: 'tel' },
  { name: 'location' as const, label: PERSONAL_TRANSLATIONS.location, type: 'text' },
  { name: 'summary' as const, label: PERSONAL_TRANSLATIONS.summary, type: 'textarea' },
  { name: 'linked_in' as const, label: PERSONAL_TRANSLATIONS.linked_in, type: 'url' },
  { name: 'github' as const, label: PERSONAL_TRANSLATIONS.github, type: 'url' },
] as const;

export const PERSONAL_INFORMATION_PREVIEW = [
  { key: 'email' as keyof PersonalInformation, icon: 'lucide:mail', label: PERSONAL_TRANSLATIONS.email },
  { key: 'phone' as keyof PersonalInformation, icon: 'lucide:phone', label: PERSONAL_TRANSLATIONS.phone },
  { key: 'location' as keyof PersonalInformation, icon: 'lucide:map-pin', label: PERSONAL_TRANSLATIONS.location },
  { key: 'linked_in' as keyof PersonalInformation, icon: 'lucide:linkedin', label: PERSONAL_TRANSLATIONS.linked_in },
  { key: 'github' as keyof PersonalInformation, icon: 'lucide:github', label: PERSONAL_TRANSLATIONS.github },
];
