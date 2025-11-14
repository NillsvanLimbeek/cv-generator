export function interpolateParams(route: string, params?: Record<string, string | number>): string {
  if (!params)
    return route;

  let url = route;
  Object.entries(params).forEach(([_, value]) => {
    url = `${url}/${value}`;
  });

  return url;
}
