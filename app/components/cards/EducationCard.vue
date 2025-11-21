<script setup lang="ts">
import { m } from '~/i18n/messages';

// TODO: types
interface Props {
  education: any[];
}

defineProps<Props>();
const emit = defineEmits<{ (event: 'add-education'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.education_card']()"
    icon="lucide:graduation-cap"
    @click="emit('add-education')"
  >
    <div v-if="!education.length">
      <UEmpty
        :title="m['empty_cards.nothing_here']()"
        :description="m['empty_cards.education_card']()"
      />
    </div>
  </CardsCollapsibleCardBase>
</template>
