<script setup lang="ts">
const emit = defineEmits<{ (event: 'add-methodologies'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    title="Metodologies"
    icon="lucide:target"
    @click="emit('add-methodologies')"
  />
</template>
