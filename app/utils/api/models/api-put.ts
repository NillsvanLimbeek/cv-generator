import type { Methodology, UpdateMethodology } from '~/models/methodolody';
import type { Technology, UpdateTechnology } from '~/models/technology';
import type { CreateUser, User } from '~/models/user';

export interface ApiPutRequest {
  '/users': Partial<CreateUser>;
  '/technologies': UpdateTechnology;
  '/methodologies': UpdateMethodology;
}

export interface ApiPutResponse {
  '/users': User;
  '/technologies': Technology;
  '/methodologies': Methodology;
}
