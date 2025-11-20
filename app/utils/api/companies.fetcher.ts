import type { CreateCompany, UpdateCompany } from '~/models/company';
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

export function updateCompany() {
  return useMutation({
    mutationFn: (data: UpdateCompany) => api.put('/companies', { ...data }),
  });
}

export function removeCompany() {
  return useMutation({
    mutationFn: (id: string) => api.remove('/companies', { id }),
  });
}
