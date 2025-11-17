<script setup lang="ts" generic="T extends {id: number; label: string}">
interface Props {
  items?: T[];
}

const { items } = defineProps<Props>();

const modelValue = defineModel<number[]>();
const selected = computed(() => {
  return items?.filter(item => modelValue.value?.includes(item.id));
});

function selectItem(e: { id: number; label: string }) {
  modelValue.value = [...(modelValue.value || []), e.id];
}

function removeItem(item: { id: number; label: string }) {
  modelValue.value = modelValue.value?.filter(selected => selected !== item.id);
}
</script>

<template>
  <div class="w-full mb-3">
    <USelectMenu
      :items
      class="w-full"
      @update:model-value="(e) => selectItem(e)"
    />
  </div>

  <div class="flex gap-3">
    <UBadge
      v-for="item in selected"
      :key="item.id"
      size="lg"
      trailing-icon="lucide:x"
      @click="() => removeItem(item)"
    >
      {{ item.label }}
    </UBadge>
  </div>
</template>
