import type { CreateTechnology } from '~/models/technology';
import type { CreateUser } from '~/models/user';

export interface ApiPutRequest {
  '/users': Partial<CreateUser>;
  '/technologies': Partial<CreateTechnology>;
}

export interface ApiPutResponse {
  '/users': User;
  '/technologies': CreateTechnology;
}
