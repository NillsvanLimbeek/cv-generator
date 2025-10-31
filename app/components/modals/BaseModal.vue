<script setup lang="ts">
interface Props {
  title: string;
  icon: string;
}

defineProps<Props>();
const emit = defineEmits<{ close: [boolean] }>();
</script>

<template>
  <UModal :close="{ onClick: () => emit('close', false) }">
    <template #title>
      <h1 class="flex gap-2 items-center">
        <UIcon :name="icon" />
        {{ title }}
      </h1>
    </template>

    <template #body>
      <slot />
    </template>
  </UModal>
</template>
