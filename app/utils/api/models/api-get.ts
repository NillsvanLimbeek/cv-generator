import type { Company } from '~/models/company';

export interface ApiGetResponse {
  '/personal-information': PersonalInformation;
  '/companies': Company[];
}

export interface ApiGetPathParams {
  '/invoices/:id': { id: string };
}
