import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { tables, useDrizzle } from './drizzle';

let _auth: ReturnType<typeof betterAuth>;

export function auth() {
  if (_auth)
    return _auth;

  const config = useRuntimeConfig();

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
    socialProviders: {
      google: {
        clientId: config.googleClientId,
        clientSecret: config.googleClientSecret,
        scope: [
          'openid',
          'email',
          'profile',
          'https://www.googleapis.com/auth/drive.file',
          'https://www.googleapis.com/auth/documents',
        ],
        authorization: { params: { access_type: 'offline', prompt: 'consent' } },
      },
    },
  });

  return _auth;
}
