import type { AuthFormField } from '@nuxt/ui';
import { m } from '~/i18n/messages';

export const SIGNUP_FIELDS: AuthFormField[] = [
  {
    name: 'name',
    type: 'text',
    label: m['auth.name'](),
    placeholder: m['auth.enter_your']({ field: m['auth.name']() }),
    required: true,
  },
  {
    name: 'email',
    type: 'email',
    label: m['auth.email'](),
    placeholder: m['auth.enter_your']({ field: m['auth.email']() }),
    required: true,
  },
  {
    name: 'password',
    label: m['auth.password'](),
    type: 'password',
    placeholder: m['auth.enter_your']({ field: m['auth.password']() }),
    required: true,
  },
];

export const SIGNIN_FIELDS: AuthFormField[] = [
  {
    name: 'email',
    type: 'email',
    label: m['auth.email'](),
    placeholder: m['auth.enter_your']({ field: m['auth.email']() }),
    required: true,
  },
  {
    name: 'password',
    label: m['auth.password'](),
    type: 'password',
    placeholder: m['auth.enter_your']({ field: m['auth.password']() }),
    required: true,
  },
];
