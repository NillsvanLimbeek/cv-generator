import type { FetchOptions } from 'ofetch';
import type { ApiGetPathParams, ApiGetResponse } from './api/models/api-get';
import type { ApiPostRequest, ApiPostResponse } from './api/models/api-post';
import { ofetch } from 'ofetch';

const baseApi = ofetch.create({
  baseURL: 'http://localhost:3000/api',
});

export function interpolateParams(route: string, params?: Record<string, string | number>): string {
  if (!params)
    return route;

  let url = route;
  Object.entries(params).forEach(([key, value]) => {
    url = url.replace(`:${key}`, String(value));
  });

  return url;
}

async function get<T extends keyof ApiGetResponse>(
  route: T,
  options?: FetchOptions & (T extends keyof ApiGetPathParams ? { params: ApiGetPathParams[T] } : { params?: never }),
): Promise<ApiGetResponse[T]> {
  const url = interpolateParams(route, options?.params);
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

export const api = {
  get,
  post,
};
