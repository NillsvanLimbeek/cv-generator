import { m } from '~/i18n/messages';

export const ADD_COMPANY_FIELDS = [
  { name: 'name', label: m['company.company_name'](), type: 'text', fullWidth: false },
  { name: 'position', label: m['company.position'](), type: 'text', fullWidth: false },
  { name: 'start_date', label: m['company.start_date'](), type: 'date', fullWidth: false },
  { name: 'end_date', label: m['company.end_date'](), type: 'date', fullWidth: false },
  { name: 'description', label: m['company.description'](), type: 'textarea', fullWidth: true },
  { name: 'technologies', label: m['company.technologies'](), type: 'select', fullWidth: true },
  { name: 'methodologies', label: m['company.methodologies'](), type: 'select', fullWidth: true },
] as const;
