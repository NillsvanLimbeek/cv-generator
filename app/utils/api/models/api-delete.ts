import type { Technology } from '~/models/technology';

export interface ApiDeleteResponse {
  '/technologies': Technology;
}

export interface ApiDeletePathParams {
  '/technologies/:id': { id: string };
}
