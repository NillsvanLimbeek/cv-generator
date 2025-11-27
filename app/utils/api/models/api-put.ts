import type { Certification, UpdateCertification } from '~/models/certification';
import type { Company, UpdateCompany } from '~/models/company';
import type { Education, UpdateEducation } from '~/models/education';
import type { Methodology, UpdateMethodology } from '~/models/methodolody';
import type { Technology, UpdateTechnology } from '~/models/technology';
import type { CreateUser, User } from '~/models/user';

export interface ApiPutRequest {
  '/users': Partial<CreateUser>;
  '/companies': UpdateCompany;
  '/technologies': UpdateTechnology;
  '/methodologies': UpdateMethodology;
  '/education': UpdateEducation;
  '/certifications': UpdateCertification;
}

export interface ApiPutResponse {
  '/users': User;
  '/companies': Company;
  '/technologies': Technology;
  '/methodologies': Methodology;
  '/education': Education;
  '/certifications': Certification;
}
