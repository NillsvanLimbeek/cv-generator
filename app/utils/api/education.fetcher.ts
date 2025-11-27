import type { CreateEducation, UpdateEducation } from '~/models/education';
import { useMutation, useQuery } from '@tanstack/vue-query';
import { api } from './fetcher';

export function getEducation() {
  return useQuery({
    queryKey: ['education'],
    queryFn: async () => {
      const data = await api.get('/education');
      return data ?? [];
    },
  });
}

export function addEducation() {
  return useMutation({
    mutationFn: (data: CreateEducation) => api.post('/education', { ...data }),
  });
}

export function updateEducation() {
  return useMutation({
    mutationFn: (data: UpdateEducation) => api.put('/education', { ...data }),
  });
}

export function removeEducation() {
  return useMutation({
    mutationFn: (id: string) => api.remove('/education', { id }),
  });
}
