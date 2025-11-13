<script setup lang="ts">
import { m } from '~/i18n/messages';

interface Props {
  item: any;
}

const { item } = defineProps<Props>();
const emit = defineEmits<{ close: [boolean]; confirm: [any] }>();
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
        @click="emit('confirm', item)"
      />
    </div>

    <pre>{{ JSON.stringify(item, null, 2) }}</pre>
  </ModalsBaseModal>
</template>
