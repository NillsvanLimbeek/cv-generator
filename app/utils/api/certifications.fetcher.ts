import type { CreateCertification, UpdateCertification } from '~/models/certification';
import { useMutation, useQuery } from '@tanstack/vue-query';
import { api } from './fetcher';

export function getCertifications() {
  return useQuery({
    queryKey: ['certifications'],
    queryFn: async () => {
      const data = await api.get('/certifications');
      return data ?? [];
    },
  });
}

export function addCertification() {
  return useMutation({
    mutationFn: (data: CreateCertification) => api.post('/certifications', { ...data }),
  });
}

export function updateCertification() {
  return useMutation({
    mutationFn: (data: UpdateCertification) => api.put('/certifications', { ...data }),
  });
}

export function removeCertification() {
  return useMutation({
    mutationFn: (id: string) => api.remove('/certifications', { id }),
  });
}
