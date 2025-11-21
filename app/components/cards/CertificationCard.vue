<script setup lang="ts">
import { m } from '~/i18n/messages';

interface Props {
  certifications: any[];
}

defineProps<Props>();
const emit = defineEmits<{ (event: 'add-certification'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.certification_card']()"
    icon="lucide:award"
    @click="emit('add-certification')"
  >
    <div v-if="!certifications.length">
      <UEmpty
        :title="m['empty_cards.nothing_here']()"
        :description="m['empty_cards.certifications_card']()"
      />
    </div>
  </CardsCollapsibleCardBase>
</template>
