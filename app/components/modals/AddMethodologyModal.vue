<script setup lang="ts">
const emit = defineEmits<{ close: [boolean] }>();
</script>

<template>
  <ModalsBaseModal
    title="Add Methodology"
    icon="lucide:target"
    @close="emit('close', true)"
  />
</template>
