<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { SignUp } from '~/models/auth';
import { SIGNUP_FIELDS } from '~/contstants/auth-field';
import { m } from '~/i18n/messages';
import { SignUpSchema } from '~/models/auth';

const auth = useAuth();
const toast = useToast();

async function onSubmit(event: FormSubmitEvent<SignUp>) {
  const { name, email, password } = event.data;

  const { error } = await auth.signUp.email({
    name,
    email,
    password,
  });

  if (error) {
    console.log(error);
  }
  else {
    toast.add({
      title: 'Success!',
      description: `You're signed up.`,
      icon: 'lucide:circle-check',
    });
    await navigateTo('/');
  }
}
</script>

<template>
  <UPageCard class="w-full max-w-md m-auto mt-52">
    <UAuthForm
      :schema="SignUpSchema"
      :title="m['auth.sign_up_title']()"
      icon="i-lucide-user"
      :fields="SIGNUP_FIELDS"
      @submit="onSubmit"
    />

    <div class="flex gap-2  items-center justify-end text-sm mt-5">
      <p>Already have a account?</p>
      <ULink
        to="/signin"
        class="text-primary underline"
      >
        Sign in
      </ULink>
    </div>
  </UPageCard>
</template>
