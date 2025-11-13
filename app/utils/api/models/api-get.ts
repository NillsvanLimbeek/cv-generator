import type { Company } from '~/models/company';
import type { Technology } from '~/models/technology';

export interface ApiGetResponse {
  '/users': User;
  '/companies': Company[];
  '/technologies': Technology[];
}

export interface ApiGetPathParams {
  '/invoices/:id': { id: string };
}
