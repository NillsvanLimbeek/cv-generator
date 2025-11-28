<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { Certification, CreateCertification } from '~/models/certification';
import { useQueryClient } from '@tanstack/vue-query';
import { ADD_CERTIFICATION_FIELDS } from '~/contstants/add-certification';
import { m } from '~/i18n/messages';
import { CreateCertificationSchema } from '~/models/certification';
import { addCertification, updateCertification } from '~/utils/api/certifications.fetcher';

interface Props {
  item?: Certification;
}

const { item: certification } = defineProps<Props>();
const emit = defineEmits<{ close: [boolean] }>();

const queryClient = useQueryClient();
const { mutate: add } = addCertification();
const { mutate: update } = updateCertification();

const state = reactive<Partial<CreateCertification>>({
  name: certification?.name || undefined,
});

function onSubmit(event: FormSubmitEvent<CreateCertification>) {
  const data = { ...event.data };
  const options = {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['certifications'] });
      emit('close', true);
    },
  };

  if (certification && !objectHasKeys(certification)) {
    update({ id: certification.id, ...data }, options);
  }
  else {
    add(data, options);
  }
}
</script>

<template>
  <ModalsBaseModal
    :title="m['certification.title']()"
    icon="lucide:award"
    @close="emit('close', true)"
  >
    <UForm
      :state
      :schema="CreateCertificationSchema"
      @submit="onSubmit"
    >
      <UFormField
        v-for="field in ADD_CERTIFICATION_FIELDS"
        :key="field.name"
        :label="field.label"
        :name="field.name"
        :required="field.required"
      >
        <UInput
          v-model="state[field.name]"
          :type="field.type"
          size="xl"
          class="w-full"
        />
      </UFormField>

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
