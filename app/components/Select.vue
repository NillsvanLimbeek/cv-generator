<script setup lang="ts">
const technologies = ref(['vue', 'react', 'svelte']);

const modelValue = defineModel<string[]>();

function selectItem(e: string) {
  modelValue.value = [...(modelValue.value || []), e];
  technologies.value = technologies.value.filter(tech => tech !== e);
}

function removeItem(item: string) {
  modelValue.value = modelValue.value?.filter(selected => selected !== item);
  technologies.value.push(item);
}
</script>

<template>
  <div class="w-full mb-3">
    <USelectMenu
      :items="technologies"
      class="w-full"
      @update:model-value="selectItem"
    />
  </div>

  <div class="flex gap-3">
    <UBadge
      v-for="item in modelValue"
      :key="item"
      size="lg"
      trailing-icon="lucide:x"
      @click="() => removeItem(item)"
    >
      {{ item }}
    </UBadge>
  </div>
</template>
