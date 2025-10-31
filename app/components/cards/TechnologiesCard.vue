<script setup lang="ts">
const emit = defineEmits<{ (event: 'add-technology'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    title="Technologies"
    icon="lucide:code"
    @click="emit('add-technology')"
  />
</template>
