import type { CreatePersonalInformation } from '~/models/personal-information';
import { useMutation, useQuery } from '@tanstack/vue-query';
import { api } from './fetcher';

export function getPersonalInformation() {
  return useQuery({
    queryKey: ['personal-information'],
    queryFn: async () => {
      const data = await api.get('/personal-information');
      return data ?? {};
    },
  });
}

export function addPersonalInformation() {
  return useMutation({
    mutationFn: (data: CreatePersonalInformation) => api.post('/personal-information', { ...data }),
  });
}

export function updatePersonalInformation() {
  return useMutation({
    mutationFn: (data: Partial<CreatePersonalInformation>) => api.put('/personal-information', { ...data }),
  });
}
