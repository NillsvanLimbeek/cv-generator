import type { Company, CreateCompany } from '~/models/company';
import type { CreateMethodology, Methodology } from '~/models/methodolody';
import type { CreateTechnology, Technology } from '~/models/technology';
import type { CreateUser, User } from '~/models/user';

export interface ApiPostRequest {
  '/users': CreateUser;
  '/companies': CreateCompany;
  '/technologies': CreateTechnology;
  '/methodologies': CreateMethodology;
}

export interface ApiPostResponse {
  '/users': User;
  '/companies': Company;
  '/technologies': Technology;
  '/methodologies': Methodology;
}
