import { createAuthClient } from 'better-auth/vue';

export default function useAuth() {
  return createAuthClient({
    baseURL: 'http://localhost:3000',
  });
}
