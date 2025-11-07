<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { CreateCompany } from '~/models/company';
import { ADD_COMPANY_FIELDS } from '~/contstants/add-company';
import { m } from '~/i18n/messages';
import { CreateCompanySchema } from '~/models/company';

const emit = defineEmits<{ close: [boolean] }>();

const state = reactive<Partial<CreateCompany>>({
  company_name: undefined,
  description: undefined,
  end_date: undefined,
  methodologies: undefined,
  position: undefined,
  start_date: undefined,
  technologies: undefined,
});

async function onSubmit(event: FormSubmitEvent<CreateCompany>) {
  console.log(event.data);
}
</script>

<template>
  <ModalsBaseModal
    title="Add Company"
    icon="lucide:briefcase"
    @close="emit('close', true)"
  >
    <UForm
      :state
      :schema="CreateCompanySchema"
      @submit="onSubmit"
    >
      <div class="grid grid-cols-2 gap-5 mb-5">
        <UFormField
          v-for="field in ADD_COMPANY_FIELDS"
          :key="field.name"
          :label="field.label"
          :name="field.name"
          :class="{ 'col-span-2': field.fullWidth }"
        >
          <div v-if="field.type === 'date'">
            <DatePicker v-model="state[field.name]" />
          </div>

          <div v-if="field.type === 'select'">
            <Select v-model="state[field.name]" />
          </div>

          <UInput
            v-if="field.type === 'text'"
            v-model="state[field.name]"
            :type="field.type"
            size="xl"
          />

          <div v-if="field.type === 'textarea'">
            <UTextarea
              v-model="state[field.name]"
              size="xl"
              class="w-full"
            />
          </div>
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
