<script setup lang="ts">
const emit = defineEmits<{ (event: 'add-certification'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    title="Certifications"
    icon="lucide:award"
    @click="emit('add-certification')"
  />
</template>
