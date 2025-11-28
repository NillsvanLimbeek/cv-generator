<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { CreateTechnology, Technology } from '~/models/technology';
import { useQueryClient } from '@tanstack/vue-query';
import { ADD_TECHNOLOGY_FIELDS } from '~/contstants/add-technology';
import { m } from '~/i18n/messages';
import { CreateTechnologySchema } from '~/models/technology';
import { addTechnology, updateTechnology } from '~/utils/api/technologies.fetcher';

interface Props {
  item?: Technology;
}

const { item: technology } = defineProps<Props>();
const emit = defineEmits<{ close: [boolean] }>();

const queryClient = useQueryClient();
const { mutate: add } = addTechnology();
const { mutate: update } = updateTechnology();

const state = reactive<Partial<CreateTechnology>>({
  name: technology?.name || undefined,
});

function onSubmit(event: FormSubmitEvent<CreateTechnology>) {
  const data = { ...event.data };
  const options = {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['technologies'] });
      emit('close', true);
    },
  };

  if (technology && !objectHasKeys(technology)) {
    update({ id: technology.id, ...data }, options);
  }
  else {
    add(data, options);
  }
}
</script>

<template>
  <ModalsBaseModal
    :title="m['technology.title']()"
    icon="lucide:code"
    @close="emit('close', true)"
  >
    <UForm
      :state
      :schema="CreateTechnologySchema"
      @submit="onSubmit"
    >
      <UFormField
        v-for="field in ADD_TECHNOLOGY_FIELDS"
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
