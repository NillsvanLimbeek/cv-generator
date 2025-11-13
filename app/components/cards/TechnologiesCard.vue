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
        <li
          v-for="technolgy in technologies"
          :key="technolgy.id"
          class="flex items-center justify-between p-2 rounded-lg border border-primary/20"
        >
          {{ technolgy.name }}

          <div class="flex gap-2">
            <UButton
              icon="lucide:edit"
              size="sm"
              variant="outline"
              @click="() => emit('edit', technolgy)"
            />
            <UButton
              icon="lucide:trash"
              size="sm"
              variant="outline"
              @click="() => emit('delete', technolgy)"
            />
          </div>
        </li>
      </ul>
    </div>
  </CardsCollapsibleCardBase>
</template>
