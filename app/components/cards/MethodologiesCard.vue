<script setup lang="ts">
import type { Methodology } from '~/models/methodolody';
import { m } from '~/i18n/messages';

interface Props {
  methodologies: Methodology[];
}

defineProps<Props>();
const emit = defineEmits<{
  (event: 'add'): void;
  (event: 'edit', payload: Methodology): void;
  (event: 'delete', payload: Methodology): void;
}>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.methodology_card']()"
    icon="lucide:target"
    @click="emit('add')"
  >
    <div v-if="!methodologies.length">
      <UEmpty
        :title="m['empty_cards.nothing_here']()"
        :description="m['empty_cards.methodologies_card']()"
      />
    </div>

    <div v-else>
      <ul class="flex flex-col gap-3 mt-3">
        <GenericItem
          v-for="methodology in methodologies"
          :key="methodology.id"
          :item="methodology"
          @edit="emit('edit', methodology)"
          @delete="emit('delete', methodology)"
        />
      </ul>
    </div>
  </CardsCollapsibleCardBase>
</template>
