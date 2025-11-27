import type { Certification } from '~/models/certification';
import type { Company } from '~/models/company';
import type { Education } from '~/models/education';
import type { Methodology } from '~/models/methodolody';
import type { Technology } from '~/models/technology';

export interface ApiDeleteResponse {
  '/companies': Company;
  '/technologies': Technology;
  '/methodologies': Methodology;
  '/education': Education;
  '/certifications': Certification;
}
