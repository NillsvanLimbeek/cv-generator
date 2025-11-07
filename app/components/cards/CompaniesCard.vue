<script setup lang="ts">
import type { Company } from '~/models/company';
import { m } from '~/i18n/messages';

interface Props {
  companies: Company[];
}

defineProps<Props>();
const emit = defineEmits<{ (event: 'add-company'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.companies_card']()"
    icon="lucide:briefcase"
    @click="emit('add-company')"
  >
    <div>
      <UEmpty
        title="Nothing here..."
        description="Click the add button to add companies to your resume"
      />
    </div>
  </CardsCollapsibleCardBase>
</template>
