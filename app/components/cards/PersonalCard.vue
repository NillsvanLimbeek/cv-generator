<script setup lang="ts">
const emit = defineEmits<{ (event: 'add-personal-information'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    title="Personal Information"
    icon="lucide:user"
    @click="emit('add-personal-information')"
  />
</template>
