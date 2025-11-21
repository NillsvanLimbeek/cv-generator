<script setup lang="ts">
import { m } from '~/i18n/messages';

const emit = defineEmits<{ close: [boolean] }>();
</script>

<template>
  <ModalsBaseModal
    :title="m['education.title']()"
    icon="lucide:graduation-cap"
    @close="emit('close', true)"
  />
</template>
