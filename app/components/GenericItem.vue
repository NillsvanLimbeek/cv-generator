<script setup lang="ts" generic="T extends {name: string;}">
interface Props {
  item: T;
}

defineProps<Props>();
const emit = defineEmits<{
  (event: 'edit'): void;
  (event: 'delete'): void;
}>();
</script>

<template>
  <li class="flex items-center justify-between p-2 rounded-lg border border-primary/20">
    {{ item.name }}

    <div class="flex gap-2">
      <UButton
        icon="lucide:edit-2"
        size="sm"
        variant="outline"
        @click="() => emit('edit')"
      />
      <UButton
        icon="lucide:trash-2"
        size="sm"
        variant="outline"
        @click="() => emit('delete')"
      />
    </div>
  </li>
</template>
