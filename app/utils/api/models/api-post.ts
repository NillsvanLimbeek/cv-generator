import type { Certification, CreateCertification } from '~/models/certification';
import type { Company, CreateCompany } from '~/models/company';
import type { CreateEducation, Education } from '~/models/education';
import type { CreateMethodology, Methodology } from '~/models/methodolody';
import type { CreateTechnology, Technology } from '~/models/technology';
import type { CreateUser, User } from '~/models/user';

export interface ApiPostRequest {
  '/users': CreateUser;
  '/companies': CreateCompany;
  '/technologies': CreateTechnology;
  '/methodologies': CreateMethodology;
  '/education': CreateEducation;
  '/certifications': CreateCertification;
}

export interface ApiPostResponse {
  '/users': User;
  '/companies': Company;
  '/technologies': Technology;
  '/methodologies': Methodology;
  '/education': Education;
  '/certifications': Certification;
}
