<!-- TODO: its a mess... -->
<script setup lang="ts">
import { DateFormatter, getLocalTimeZone, parseDate } from '@internationalized/date';

// TODO: time format - 'nl-NL' - 'en-GB'
const df = new DateFormatter('en-GB', {
  dateStyle: 'long',
});

const modelValue = defineModel<number>('modelValue', {
  get(value) {
    if (value) {
      try {
        const date = new Date(value);

        // Check if the date is valid
        if (Number.isNaN(date.getTime())) {
          console.error('Invalid timestamp provided to date picker:', value);
          return null;
        }

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const dateString = `${year}-${month}-${day}`;

        // parseDate returns a CalendarDate which implements DateValue
        return parseDate(dateString);
      }
      catch (error) {
        console.error('Error parsing date:', error);
        return null;
      }
    }
    return null;
  },
  set(value) {
    // Convert CalendarDate back to timestamp
    return value ? value.toDate(getLocalTimeZone()).getTime() : undefined;
  },
});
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
