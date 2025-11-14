import type { CreateCompany } from '~/models/company';
import { useMutation, useQuery } from '@tanstack/vue-query';
import { api } from './fetcher';

export function getCompanies() {
  return useQuery({
    queryKey: ['companies'],
    queryFn: () => api.get('/companies'),
  });
}

export function addCompany() {
  return useMutation({
    mutationFn: (data: CreateCompany) => api.post('/companies', { ...data }),
  });
}
