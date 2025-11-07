import { useQuery } from '@tanstack/vue-query';
import { api } from './fetcher';

export function getCompanies() {
  return useQuery({
    queryKey: ['companies'],
    queryFn: () => api.get('/companies'),
  });
}
