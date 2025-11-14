<script setup lang="ts" generic="T extends {id: string; type: 'technology'; name: string}">
import { useQueryClient } from '@tanstack/vue-query';
import { m } from '~/i18n/messages';
import { removeTechnology } from '~/utils/api/technologies.fetcher';

interface Props {
  item: T;
}

const { item } = defineProps<Props>();
const emit = defineEmits<{ close: [boolean] }>();

const queryClient = useQueryClient();
const { mutate } = removeTechnology();

function deleteAppData(item: T) {
  if (item.type === 'technology') {
    mutate(item.id, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['technologies'] });
        emit('close', true);
      },
    });
  }
}
</script>

<template>
  <ModalsBaseModal
    icon="lucide:trash"
    title="Delete"
  >
    <p>Are you sure you want to delete {{ item.name }}</p>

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
        @click="() => deleteAppData(item)"
      />
    </div>
  </ModalsBaseModal>
</template>
