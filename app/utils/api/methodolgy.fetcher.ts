import type { CreateMethodology } from '~/models/methodolody';
import { useMutation, useQuery } from '@tanstack/vue-query';
import { api } from './fetcher';

export function getMethodologies() {
  return useQuery({
    queryKey: ['methodologies'],
    queryFn: async () => {
      const data = await api.get('/methodologies');
      return data ?? [];
    },
  });
}

export function addMethodology() {
  return useMutation({
    mutationFn: (data: CreateMethodology) => api.post('/methodologies', { ...data }),
  });
}
