import type { CreateTechnology, UpdateTechnology } from '~/models/technology';
import { useMutation, useQuery } from '@tanstack/vue-query';
import { api } from './fetcher';

export function getTechnologies() {
  return useQuery({
    queryKey: ['technologies'],
    queryFn: async () => {
      const data = await api.get('/technologies');
      return data ?? {};
    },
  });
}

export function addTechnology() {
  return useMutation({
    mutationFn: (data: CreateTechnology) => api.post('/technologies', { ...data }),
  });
}

export function updateTechnology() {
  return useMutation({
    mutationFn: (data: UpdateTechnology) => api.put('/technologies', { ...data }),
  });
}

export function removeTechnology() {
  return useMutation({
    mutationFn: (id: string) => api.remove('/technologies', { id }),
  });
}
