<script setup lang="ts">
import { m } from '~/i18n/messages';

const emit = defineEmits<{ close: [boolean] }>();
</script>

<template>
  <ModalsBaseModal
    :title="m['certification.title']()"
    icon="lucide:award"
    @close="emit('close', true)"
  />
</template>
