<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { Company, CreateCompany } from '~/models/company';
import { useQueryClient } from '@tanstack/vue-query';
import { ADD_COMPANY_FIELDS } from '~/contstants/add-company';
import { m } from '~/i18n/messages';
import { CreateCompanySchema } from '~/models/company';
import { addCompany, updateCompany } from '~/utils/api/companies.fetcher';
import { getMethodologies } from '~/utils/api/methodolgy.fetcher';
import { getTechnologies } from '~/utils/api/technologies.fetcher';

interface Props {
  item?: Company;
}

const { item: company } = defineProps<Props>();
const emit = defineEmits<{ close: [boolean] }>();

const { data: technologies } = getTechnologies();
const { data: methodologies } = getMethodologies();

const queryClient = useQueryClient();
const { mutate: add } = addCompany();
const { mutate: update } = updateCompany();

const state = reactive<Partial<CreateCompany>>({
  name: company?.name || undefined,
  description: company?.description || undefined,
  methodologies: company?.methodologies.map(methdology => methdology.id) || undefined,
  position: company?.position || undefined,
  technologies: company?.technologies.map(technology => technology.id) || undefined,
  start_date: company?.start_date || undefined,
  end_date: company?.end_date || undefined,
});

function getSelectItems(fieldName: keyof CreateCompany) {
  if (fieldName === 'technologies') {
    return technologies.value?.map(technology => ({
      id: technology.id,
      label: technology.name,
    })) || [];
  }

  if (fieldName === 'methodologies') {
    return methodologies.value?.map(methodology => ({
      id: methodology.id,
      label: methodology.name,
    })) || [];
  }

  return [];
}
async function onSubmit(event: FormSubmitEvent<CreateCompany>) {
  const data = { ...event.data };
  const options = {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['companies'] });
      emit('close', true);
    },
  };

  if (company && !objectHasKeys(company)) {
    update({ id: company.id, ...data }, options);
  }
  else {
    add(data, options);
  }
}
</script>

<template>
  <ModalsBaseModal
    :title="m['company.title']()"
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
          :required="field.required"
          :class="{ 'col-span-2': field.fullWidth }"
        >
          <div v-if="field.type === 'date'">
            <DatePicker v-model="state[field.name]" />
          </div>

          <div v-if="field.type === 'select'">
            <Select
              v-model="state[field.name]"
              :items="getSelectItems(field.name)"
            />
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
