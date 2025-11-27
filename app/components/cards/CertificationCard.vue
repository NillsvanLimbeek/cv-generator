<script setup lang="ts">
import type { Certification } from '~/models/certification';
import { m } from '~/i18n/messages';

interface Props {
  certifications: Certification[];
}

defineProps<Props>();
const emit = defineEmits<{
  (event: 'add'): void;
  (event: 'edit', payload: Certification): void;
  (event: 'delete', payload: Certification): void;
}>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.certification_card']()"
    icon="lucide:award"
    @click="emit('add')"
  >
    <div v-if="!certifications.length">
      <UEmpty
        :title="m['empty_cards.nothing_here']()"
        :description="m['empty_cards.certifications_card']()"
      />
    </div>

    <div v-else>
      <ul class="flex flex-col gap-3 mt-3">
        <GenericItem
          v-for="certification in certifications"
          :key="certification.id"
          :item="certification"
          @edit="emit('edit', certification)"
          @delete="emit('delete', certification)"
        />
      </ul>
    </div>
  </CardsCollapsibleCardBase>
</template>
