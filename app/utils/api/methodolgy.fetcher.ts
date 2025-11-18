import type { CreateMethodology, UpdateMethodology } from '~/models/methodolody';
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

export function updateMethodology() {
  return useMutation({
    mutationFn: (data: UpdateMethodology) => api.put('/methodologies', { ...data }),
  });
}

export function removeMethodology() {
  return useMutation({
    mutationFn: (id: string) => api.remove('/methodologies', { id }),
  });
}
