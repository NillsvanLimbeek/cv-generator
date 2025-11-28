<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { CreateEducation, Education } from '~/models/education';
import { useQueryClient } from '@tanstack/vue-query';
import { ADD_EDUCATION_FIELDS } from '~/contstants/add-education';
import { m } from '~/i18n/messages';
import { CreateEducationSchema } from '~/models/education';
import { addEducation, updateEducation } from '~/utils/api/education.fetcher';

interface Props {
  item?: Education;
}

const { item: education } = defineProps<Props>();
const emit = defineEmits<{ close: [boolean] }>();

const queryClient = useQueryClient();
const { mutate: add } = addEducation();
const { mutate: update } = updateEducation();

const state = reactive<Partial<CreateEducation>>({
  name: education?.name || undefined,
  school_name: education?.school_name || undefined,
  start_date: education?.start_date || undefined,
  end_date: education?.end_date || undefined,
  description: education?.description || undefined,
});

async function onSubmit(event: FormSubmitEvent<CreateEducation>) {
  const data = { ...event.data };
  const options = {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['education'] });
      emit('close', true);
    },
  };

  if (education && !objectHasKeys(education)) {
    update({ id: education.id, ...data }, options);
  }
  else {
    add(data, options);
  }
}
</script>

<template>
  <ModalsBaseModal
    :title="m['education.title']()"
    icon="lucide:graduation-cap"
    @close="emit('close', true)"
  >
    <UForm
      :state
      :schema="CreateEducationSchema"
      @submit="onSubmit"
    >
      <div class="grid grid-cols-2 gap-5 mb-5">
        <UFormField
          v-for="field in ADD_EDUCATION_FIELDS"
          :key="field.name"
          :label="field.label"
          :name="field.name"
          :required="field.required"
          :class="{ 'col-span-2': field.fullWidth }"
        >
          <div v-if="field.type === 'date'">
            <DatePicker v-model="state[field.name]" />
          </div>

          <UInput
            v-if="field.type === 'text'"
            v-model="state[field.name]"
            :type="field.type"
            size="xl"
            class="w-full"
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
