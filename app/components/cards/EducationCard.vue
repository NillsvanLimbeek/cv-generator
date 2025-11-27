<script setup lang="ts">
import type { Education } from '~/models/education';
import { m } from '~/i18n/messages';

interface Props {
  education: Education[];
}

defineProps<Props>();
const emit = defineEmits<{
  (event: 'add'): void;
  (event: 'edit', payload: Education): void;
  (event: 'delete', payload: Education): void;
}>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.education_card']()"
    icon="lucide:graduation-cap"
    @click="emit('add')"
  >
    <div v-if="!education.length">
      <UEmpty
        :title="m['empty_cards.nothing_here']()"
        :description="m['empty_cards.education_card']()"
      />
    </div>

    <div v-else>
      <ul class="flex flex-col gap-3 mt-3">
        <GenericItem
          v-for="item in education"
          :key="item.id"
          :item
          @edit="emit('edit', item)"
          @delete="emit('delete', item)"
        />
      </ul>
    </div>
  </CardsCollapsibleCardBase>
</template>
