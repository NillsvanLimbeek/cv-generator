import type { Company } from '~/models/company';

export interface ApiGetResponse {
  '/users': User;
  '/companies': Company[];
}

export interface ApiGetPathParams {
  '/invoices/:id': { id: string };
}
