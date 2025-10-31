<script setup lang="ts">
const emit = defineEmits<{ close: [boolean] }>();
</script>

<template>
  <ModalsBaseModal
    title="Add Certification"
    icon="lucide:award"
    @close="emit('close', true)"
  />
</template>
