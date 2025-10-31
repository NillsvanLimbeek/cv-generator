<script setup lang="ts">
import { m } from '~/i18n/messages';

const emit = defineEmits<{ (event: 'add-certification'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.certification_card']()"
    icon="lucide:award"
    @click="emit('add-certification')"
  />
</template>
