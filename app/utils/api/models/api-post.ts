import type { CreateTechnology, Technology } from '~/models/technology';
import type { CreateUser } from '~/models/user';

export interface ApiPostRequest {
  '/users': CreateUser;
  '/technologies': CreateTechnology;
}

export interface ApiPostResponse {
  '/users': User;
  '/technologies': Technology;
}
