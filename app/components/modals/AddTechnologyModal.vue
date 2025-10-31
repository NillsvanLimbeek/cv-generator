<script setup lang="ts">
const emit = defineEmits<{ close: [boolean] }>();
</script>

<template>
  <ModalsBaseModal
    title="Add Technology"
    icon="lucide:code"
    @close="emit('close', true)"
  />
</template>
