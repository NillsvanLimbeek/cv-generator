import { m } from '~/i18n/messages';

export const ADD_COMPANY_FIELDS = [
  { name: 'name', label: m['company.company_name'](), type: 'text', fullWidth: false, required: true },
  { name: 'position', label: m['company.position'](), type: 'text', fullWidth: false, required: true },
  { name: 'start_date', label: m['company.start_date'](), type: 'date', fullWidth: false, required: true },
  { name: 'end_date', label: m['company.end_date'](), type: 'date', fullWidth: false, required: false },
  { name: 'description', label: m['company.description'](), type: 'textarea', fullWidth: true, required: true },
  { name: 'technologies', label: m['company.technologies'](), type: 'select', fullWidth: true, required: true },
  { name: 'methodologies', label: m['company.methodologies'](), type: 'select', fullWidth: true, required: true },
] as const;
