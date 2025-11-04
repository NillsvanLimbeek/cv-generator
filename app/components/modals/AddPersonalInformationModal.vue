<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { PersonalInformation } from '~/models/personal-information';
import { PERSONAL_INFORMATION_FIELDS } from '~/contstants/personal-info';
import { m } from '~/i18n/messages';
import { PersonalInformationSchema } from '~/models/personal-information';

const emit = defineEmits<{ close: [boolean] }>();

const state = reactive<Partial<PersonalInformation>>({
  full_name: undefined,
  email: undefined,
  phone: undefined,
  location: undefined,
  summary: undefined,
  linked_in: undefined,
  github: undefined,
});

async function onSubmit(event: FormSubmitEvent<PersonalInformation>) {
  console.log(event.data);
}
</script>

<template>
  <ModalsBaseModal
    :title="m['personal_information_modal.title']()"
    icon="lucide:user"
    @close="emit('close', true)"
  >
    <UForm
      :schema="PersonalInformationSchema"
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
          :label="m['forms.submit']()"
          color="primary"
        />
      </div>
    </UForm>
  </ModalsBaseModal>
</template>
