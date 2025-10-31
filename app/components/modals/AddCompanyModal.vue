<script setup lang="ts">
const emit = defineEmits<{ close: [boolean] }>();
</script>

<template>
  <ModalsBaseModal
    title="Add Company"
    icon="lucide:briefcase"
    @close="emit('close', true)"
  />
</template>
