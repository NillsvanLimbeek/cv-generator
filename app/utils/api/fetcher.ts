import type { FetchOptions } from 'ofetch';
import type { ApiDeleteResponse } from './models/api-delete';
import type { ApiGetResponse } from './models/api-get';
import type { ApiPostRequest, ApiPostResponse } from './models/api-post';
import type { ApiPutRequest, ApiPutResponse } from './models/api-put';
import { ofetch } from 'ofetch';
import { interpolateParams } from './interpolate-params';

const baseApi = ofetch.create({
  baseURL: 'http://localhost:3000/api',
});

async function get<T extends keyof ApiGetResponse>(
  route: T,
  params?: Record<string, string>,
  options?: FetchOptions,
): Promise<ApiGetResponse[T]> {
  const url = interpolateParams(route, params);
  const res = await baseApi(url, {
    method: 'GET',
    ...options,
  });

  return res;
}

async function post<T extends keyof ApiPostRequest>(
  route: T,
  body: ApiPostRequest[T],
  options?: FetchOptions,
): Promise<ApiPostResponse[T]> {
  const res = await baseApi(route, {
    method: 'POST',
    body,
    ...options,
  });

  return res;
}

async function put<T extends keyof ApiPutRequest>(
  route: T,
  body: ApiPutRequest[T],
  options?: FetchOptions,
): Promise<ApiPutResponse[T]> {
  const res = await baseApi(route, {
    method: 'PUT',
    body,
    ...options,
  });

  return res;
}

async function remove<T extends keyof ApiDeleteResponse>(
  route: T,
  params: Record<string, string>,
  options?: FetchOptions,
): Promise<ApiDeleteResponse[T]> {
  const url = interpolateParams(route, params);
  const res = await baseApi(url, {
    method: 'DELETE',
    ...options,
  });

  return res;
}

export const api = {
  get,
  post,
  put,
  remove,
};
