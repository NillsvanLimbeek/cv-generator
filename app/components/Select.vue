<script setup lang="ts">
const technologies = ref(['vue', 'react', 'svelte']);

const modelValue = defineModel<string[]>();

function selectTech(e: string) {
  modelValue.value = [...(modelValue.value || []), e];
  technologies.value = technologies.value.filter(tech => tech !== e);
}
</script>

<template>
  <div class="w-full">
    <USelectMenu
      :items="technologies"
      class="w-full"
      @update:model-value="selectTech"
    />
  </div>
</template>
