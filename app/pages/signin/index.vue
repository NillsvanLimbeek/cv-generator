<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { SignIn } from '~/models/auth';
import { SIGNIN_FIELDS } from '~/contstants/auth-field';
import { m } from '~/i18n/messages';
import { SignInSchema } from '~/models/auth';

const auth = useAuth();
const toast = useToast();

async function onSubmit(event: FormSubmitEvent<SignIn>) {
  const { email, password } = event.data;

  const { error } = await auth.signIn.email({
    email,
    password,
  });

  if (error) {
    console.log(error);
  }
  else {
    toast.add({
      title: 'Success!',
      description: `You're signed in.`,
      icon: 'lucide:circle-check',
    });
    await navigateTo('/');
  }
}
</script>

<template>
  <UPageCard class="w-full max-w-md m-auto mt-52">
    <UAuthForm
      :schema="SignInSchema"
      :title="m['auth.sign_in_title']()"
      icon="i-lucide-user"
      :fields="SIGNIN_FIELDS"
      @submit="onSubmit"
    />

    <div class="flex gap-2  items-center justify-end text-sm mt-5">
      <p>Don't have a account yet?</p>
      <ULink
        to="/signup"
        class="text-primary underline"
      >
        Sign up
      </ULink>
    </div>
  </UPageCard>
</template>
