import type { Company } from '~/models/company';
import type { Methodology } from '~/models/methodolody';
import type { Technology } from '~/models/technology';

export interface ApiDeleteResponse {
  '/companies': Company;
  '/technologies': Technology;
  '/methodologies': Methodology;
}
