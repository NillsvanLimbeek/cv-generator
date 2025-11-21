<script setup lang="ts">
import type { Company } from '~/models/company';
import { m } from '~/i18n/messages';

interface Props {
  companies: Company[];
}

defineProps<Props>();
const emit = defineEmits<{
  (event: 'add'): void;
  (event: 'edit', payload: Company): void;
  (event: 'delete', payload: Company): void;
}>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.companies_card']()"
    icon="lucide:briefcase"
    @click="emit('add')"
  >
    <div v-if="!companies.length">
      <UEmpty
        :title="m['empty_cards.nothing_here']()"
        :description="m['empty_cards.companies_card']()"
      />
    </div>

    <div v-else>
      <ul class="flex flex-col gap-3 mt-3">
        <GenericItem
          v-for="company in companies"
          :key="company.id"
          :item="company"
          @edit="emit('edit', company)"
          @delete="emit('delete', company)"
        />
      </ul>
    </div>
  </CardsCollapsibleCardBase>
</template>
