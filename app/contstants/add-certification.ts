import { m } from '~/i18n/messages';

export const ADD_CERTIFICATION_FIELDS = [
  { name: 'name', label: m['certification.name'](), type: 'text', required: true },
] as const;
