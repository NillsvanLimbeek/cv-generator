<script setup lang="ts">
import type { Technology } from '~/models/technology';
import { m } from '~/i18n/messages';

interface Props {
  technologies: Technology[];
}

defineProps<Props>();
const emit = defineEmits<{
  (event: 'add'): void;
  (event: 'edit', payload: Technology): void;
  (event: 'delete', payload: Technology): void;
}>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['company.technologies']()"
    icon="lucide:code"
    @click="emit('add')"
  >
    <div v-if="!technologies.length">
      <UEmpty
        title="Nothing here"
        description="Click the add button to add technologies"
      />
    </div>

    <div v-else>
      <ul class="flex flex-col gap-3 mt-3">
        <GenericItem
          v-for="technology in technologies"
          :key="technology.id"
          :item="technology"
          @edit="emit('edit', technology)"
          @delete="emit('delete', technology)"
        />
      </ul>
    </div>
  </CardsCollapsibleCardBase>
</template>
