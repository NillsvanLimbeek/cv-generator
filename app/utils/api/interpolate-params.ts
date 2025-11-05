export function interpolateParams(route: string, params?: Record<string, string | number>): string {
  if (!params)
    return route;

  let url = route;
  Object.entries(params).forEach(([key, value]) => {
    url = url.replace(`:${key}`, String(value));
  });

  return url;
}
