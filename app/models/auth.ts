import { z } from 'zod';
import { m } from '~/i18n/messages';

export const SignUpSchema = z.object({
  name: z.string({ error: m['forms.is_required']({ name: m['auth.name']() }) }),
  email: z.email({ error: iss => iss.input === undefined ? m['forms.is_required']({ name: m['auth.email']() }) : m['forms.invalid_email']() }),
  password: z.string({ error: m['forms.is_required']({ name: m['auth.password']() }) }).min(8, 'Must be at least 8 characters'),
});

export const SignInSchema = SignUpSchema.omit({
  name: true,
});

export type SignUp = z.output<typeof SignUpSchema>;
export type SignIn = z.output<typeof SignInSchema>;
