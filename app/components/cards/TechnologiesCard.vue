<script setup lang="ts">
import { m } from '~/i18n/messages';

const emit = defineEmits<{ (event: 'add-technology'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.personal_card']()"
    icon="lucide:code"
    @click="emit('add-technology')"
  />
</template>
