<script setup lang="ts">
interface Props {
  fullName: string;
  title: string;
}

defineProps<Props>();
</script>

<template>
  <div class="absolute top-96">
    <h2 class="text-7xl">
      {{ fullName }}
    </h2>
    <p class="text-2xl">
      {{ title }}
    </p>
  </div>
</template>
