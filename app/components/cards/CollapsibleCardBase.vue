<script setup lang="ts">
interface Props {
  title: string;
  icon: string;
  button?: string;
  buttonIcon?: string;
}

const { button = 'Add', buttonIcon = 'lucide:plus' } = defineProps<Props>();
const emit = defineEmits<{ (event: 'click'): void }>();
</script>

<template>
  <div class="relative rounded-lg overflow-hidden bg-default ring ring-default divide-y divide-default mb-5 p-4">
    <div class="flex w-full justify-between gap-10">
      <UCollapsible class="flex flex-col gap-2 w-full">
        <UButton
          variant="ghost"
          trailing-icon="lucide:chevron-down"
          class="group flex gap-3 items-center text-white"
          :ui="{
            trailingIcon: 'group-data-[state=open]:rotate-180 transition-transform duration-200',
          }"
        >
          <UIcon :name="icon" />
          {{ title }}
        </UButton>

        <template #content>
          <slot />
        </template>
      </UCollapsible>

      <UButton
        class="self-start absolute top-4 right-4"
        @click="emit('click')"
      >
        <UIcon :name="buttonIcon" />
        {{ button }}
      </UButton>
    </div>
  </div>
</template>
