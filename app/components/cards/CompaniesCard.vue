<script setup lang="ts">
const emit = defineEmits<{ (event: 'add-company'): void }>();
</script>

<template>
  <CardsCollapsibleCardBase
    title="Companies"
    icon="lucide:briefcase"
    @click="emit('add-company')"
  />
</template>
