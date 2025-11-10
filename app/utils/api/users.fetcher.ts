import type { CreateUser } from '~/models/personal-information';
import { useMutation, useQuery } from '@tanstack/vue-query';
import { api } from './fetcher';

export function getUser() {
  return useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const data = await api.get('/users');
      return data ?? {};
    },
  });
}

export function addUser() {
  return useMutation({
    mutationFn: (data: CreateUser) => api.post('/users', { ...data }),
  });
}

export function updateUser() {
  return useMutation({
    mutationFn: (data: Partial<CreateUser>) => api.put('/users', { ...data }),
  });
}
