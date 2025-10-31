<script setup lang="ts">
import { m } from '~/i18n/messages';

const emit = defineEmits<{ (event: 'add-personal-information'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.personal_card']()"
    icon="lucide:user"
    @click="emit('add-personal-information')"
  />
</template>
