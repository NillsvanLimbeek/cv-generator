<script setup lang="ts">
interface Props {
  title: string;
  icon: string;
}

defineProps<Props>();
const emit = defineEmits<{ (event: 'click'): void }>();
</script>

<template>
  <UCard class="mb-5">
    <template #header>
      <div class="flex gap-3 items-center">
        <h2 class="flex gap-3 items-center">
          <UIcon :name="icon" />
          {{ title }}
        </h2>

        <UButton
          class="ml-auto"
          @click="emit('click')"
        >
          <UIcon name="lucide:plus" />
          Add
        </UButton>
      </div>
    </template>
  </UCard>
</template>
