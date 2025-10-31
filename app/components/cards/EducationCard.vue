<script setup lang="ts">
import { m } from '~/i18n/messages';

const emit = defineEmits<{ (event: 'add-education'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.education_card']()"
    icon="lucide:graduation-cap"
    @click="emit('add-education')"
  />
</template>
