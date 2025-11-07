<script setup lang="ts">
import type { DateValue } from '@internationalized/date';
import { DateFormatter, getLocalTimeZone } from '@internationalized/date';

// TODO: time format - 'nl-NL' - 'en-GB'
const df = new DateFormatter('en-GB', {
  dateStyle: 'long',
});

const modelValue = defineModel<DateValue>();
</script>

<template>
  <UPopover>
    <UButton
      color="neutral"
      variant="outline"
      icon="i-lucide-calendar"
      class="w-full py-2.75"
    >
      {{ modelValue ? df.format(modelValue.toDate(getLocalTimeZone())) : 'Select a date' }}
    </UButton>

    <template #content>
      <UCalendar
        v-model="modelValue"
        class="p-2"
      />
    </template>
  </UPopover>
</template>
