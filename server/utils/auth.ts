import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { tables, useDrizzle } from './drizzle';

let _auth: ReturnType<typeof betterAuth>;

export function auth() {
  if (_auth)
    return _auth;

  _auth = betterAuth({
    database: drizzleAdapter(useDrizzle(), {
      provider: 'sqlite',
      schema: tables,
    }),
    emailAndPassword: {
      enabled: true,
    },
    user: {
      deleteUser: {
        enabled: true,
      },
    },
  });

  return _auth;
}
