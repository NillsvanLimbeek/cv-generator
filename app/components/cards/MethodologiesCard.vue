<script setup lang="ts">
import { m } from '~/i18n/messages';

const emit = defineEmits<{ (event: 'add-methodologies'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.methodology_card']()"
    icon="lucide:target"
    @click="emit('add-methodologies')"
  />
</template>
