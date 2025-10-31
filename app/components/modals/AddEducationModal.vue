<script setup lang="ts">
const emit = defineEmits<{ close: [boolean] }>();
</script>

<template>
  <ModalsBaseModal
    title="Add Education"
    icon="lucide:graduation-cap"
    @close="emit('close', true)"
  />
</template>
