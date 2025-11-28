import { m } from '~/i18n/messages';

export const ADD_EDUCATION_FIELDS = [
  { name: 'name', label: m['education.name'](), type: 'text', fullWidth: true, required: true },
  { name: 'school_name', label: m['education.school_name'](), type: 'text', fullWidth: true, required: true },
  { name: 'start_date', label: m['education.start_date'](), type: 'date', fullWidth: false, required: true },
  { name: 'end_date', label: m['education.end_date'](), type: 'date', fullWidth: false, required: false },
  { name: 'description', label: m['education.description'](), type: 'textarea', fullWidth: true, required: true },
] as const;
