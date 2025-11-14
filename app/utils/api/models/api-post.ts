import type { Company, CreateCompany } from '~/models/company';
import type { CreateTechnology, Technology } from '~/models/technology';
import type { CreateUser } from '~/models/user';

export interface ApiPostRequest {
  '/users': CreateUser;
  '/companies': CreateCompany;
  '/technologies': CreateTechnology;
}

export interface ApiPostResponse {
  '/users': User;
  '/companies': Company;
  '/technologies': Technology;
}
