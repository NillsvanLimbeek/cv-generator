<script setup lang="ts">
const emit = defineEmits<{ (event: 'add-education'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    title="Education"
    icon="lucide:graduation-cap"
    @click="emit('add-education')"
  />
</template>
