import type { CreateTechnology, UpdateTechnology } from '~/models/technology';
import type { CreateUser } from '~/models/user';

export interface ApiPutRequest {
  '/users': Partial<CreateUser>;
  '/technologies': UpdateTechnology;
}

export interface ApiPutResponse {
  '/users': User;
  '/technologies': CreateTechnology;
}
