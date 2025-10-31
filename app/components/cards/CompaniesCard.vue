<script setup lang="ts">
import { m } from '~/i18n/messages';

const emit = defineEmits<{ (event: 'add-company'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.companies_card']()"
    icon="lucide:briefcase"
    @click="emit('add-company')"
  />
</template>
