<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { CreateMethodology, Methodology } from '~/models/methodolody';
import { useQueryClient } from '@tanstack/vue-query';
import { ADD_METHODOLOGY_FIELDS } from '~/contstants/add-methodology';
import { m } from '~/i18n/messages';
import { CreateMethodologySchema } from '~/models/methodolody';
import { addMethodology, updateMethodology } from '~/utils/api/methodolgy.fetcher';

interface Props {
  item?: Methodology;
}

const { item: methodology } = defineProps<Props>();
const emit = defineEmits<{ close: [boolean] }>();

const queryClient = useQueryClient();
const { mutate: add } = addMethodology();
const { mutate: update } = updateMethodology();

const state = reactive<Partial<CreateMethodology>>({
  name: methodology?.name || undefined,
});

function onSubmit(event: FormSubmitEvent<CreateMethodology>) {
  const data = { ...event.data };
  const options = {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['methodologies'] });
      emit('close', true);
    },
  };

  if (methodology && !objectHasKeys(methodology)) {
    update({ id: methodology.id, ...data }, options);
  }
  else {
    add(data, options);
  }
}
</script>

<template>
  <ModalsBaseModal
    :title="m['company.title']()"
    icon="lucide:target"
    @close="emit('close', true)"
  >
    <UForm
      :state
      :schema="CreateMethodologySchema"
      @submit="onSubmit"
    >
      <UFormField
        v-for="field in ADD_METHODOLOGY_FIELDS"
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
