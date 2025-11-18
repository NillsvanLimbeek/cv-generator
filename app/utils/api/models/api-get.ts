import type { Company } from '~/models/company';
import type { Methodology } from '~/models/methodolody';
import type { Technology } from '~/models/technology';
import type { User } from '~/models/user';

export interface ApiGetResponse {
  '/users': User;
  '/companies': Company[];
  '/technologies': Technology[];
  '/methodologies': Methodology[];
}

export interface ApiGetPathParams {
  '/invoices/:id': { id: string };
}
