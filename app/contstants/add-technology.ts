import { m } from '~/i18n/messages';

export const ADD_TECHNOLOGY_FIELDS = [
  { name: 'name', label: m['technology.name'](), type: 'text', required: true },
] as const;
