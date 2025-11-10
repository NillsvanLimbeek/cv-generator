<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { CreateUser } from '~/models/personal-information';
import { useQueryClient } from '@tanstack/vue-query';
import { PERSONAL_INFORMATION_FIELDS } from '~/contstants/personal-info';
import { m } from '~/i18n/messages';
import { CreateUserSchema } from '~/models/personal-information';
import { addUser, getUser, updateUser } from '~/utils/api/users.fetcher';

const emit = defineEmits<{ close: [boolean] }>();

const queryClient = useQueryClient();
const { data } = getUser();
const { mutate: addPersonalInfo } = addUser();
const { mutate: updatePersonalInfo } = updateUser();

const state = reactive<Partial<User>>({
  full_name: data.value?.full_name || undefined,
  email: data.value?.email || undefined,
  phone: data.value?.phone || undefined,
  location: data.value?.location || undefined,
  summary: data.value?.summary || undefined,
  linked_in: data.value?.linked_in || undefined,
  github: data.value?.github || undefined,
});

// TODO: cleaner if its all handled in one function
async function onSubmit(event: FormSubmitEvent<CreateUser>) {
  if (data) {
    updatePersonalInfo(
      { ...event.data },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['user'] });
          emit('close', true);
        },
      },
    );
  }
  else {
    addPersonalInfo(
      { ...event.data },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['user'] });
          emit('close', true);
        },
      },
    );
  }
}
</script>

<template>
  <ModalsBaseModal
    :title="data ? 'Edit' : m['personal_information.title']()"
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
          :label="data ? 'Update' : m['forms.submit']()"
          color="primary"
        />
      </div>
    </UForm>
  </ModalsBaseModal>
</template>
