import { m } from '~/i18n/messages';

export const ADD_METHODOLOGY_FIELDS = [
  { name: 'name', label: m['methodolody.name'](), type: 'text', required: true },
] as const;
