<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { CreateUser } from '~/models/user';
import { useQueryClient } from '@tanstack/vue-query';
import { PERSONAL_INFORMATION_FIELDS } from '~/contstants/personal-info';
import { m } from '~/i18n/messages';
import { CreateUserSchema } from '~/models/user';
import { addUser, getUser, updateUser } from '~/utils/api/users.fetcher';

const emit = defineEmits<{ close: [boolean] }>();

const queryClient = useQueryClient();
const { data: user } = getUser();
const { mutate: addPersonalInfo } = addUser();
const { mutate: updatePersonalInfo } = updateUser();

const state = reactive<Partial<CreateUser>>({
  full_name: user.value?.full_name || undefined,
  email: user.value?.email || undefined,
  phone: user.value?.phone || undefined,
  location: user.value?.location || undefined,
  summary: user.value?.summary || undefined,
  linked_in: user.value?.linked_in || undefined,
  github: user.value?.github || undefined,
});

async function onSubmit(event: FormSubmitEvent<CreateUser>) {
  const data = { ...event.data };
  const options = {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      emit('close', true);
    },
  };

  !objectHasKeys(user)
    ? updatePersonalInfo(data, options)
    : addPersonalInfo(data, options);
}
</script>

<template>
  <ModalsBaseModal
    :title="objectHasKeys(user) ? 'Edit' : m['personal_information.title']()"
    icon="lucide:user"
    @close="emit('close', true)"
  >
    <UForm
      :schema="CreateUserSchema"
      :state
      @submit="onSubmit"
    >
      <div class="grid grid-cols-2 gap-5 mb-5">
        <UFormField
          v-for="field in PERSONAL_INFORMATION_FIELDS.slice(0, 4)"
          :key="field.name"
          :label="field.label"
          :name="field.name"
        >
          <UInput
            v-model="state[field.name]"
            :type="field.type"
            size="xl"
          />
        </UFormField>
      </div>

      <div class="w-full flex flex-col gap-5">
        <UFormField
          v-for="field in PERSONAL_INFORMATION_FIELDS.slice(4)"
          :key="field.name"
          :label="field.label"
          :name="field.name"
        >
          <UTextarea
            v-if="field.type === 'textarea'"
            v-model="state[field.name]"
            class="w-full"
            size="xl"
          />

          <UInput
            v-else
            v-model="state[field.name]"
            :type="field.type"
            class="w-full"
            size="xl"
          />
        </UFormField>
      </div>

      <div class="flex gap-3 mt-5 w-full justify-end">
        <UButton
          :label="m['forms.cancel']()"
          variant="outline"
          @click="emit('close', true)"
        />

        <UButton
          type="submit"
          :label="objectHasKeys(user) ? 'Update' : m['forms.submit']()"
          color="primary"
        />
      </div>
    </UForm>
  </ModalsBaseModal>
</template>
