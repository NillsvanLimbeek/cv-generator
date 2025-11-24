<script setup lang="ts">
import type { Company } from '~/models/company';
import { differenceInCalendarYears } from 'date-fns';
import { m } from '~/i18n/messages';

interface Props {
  companies: Company[];
}

const { companies } = defineProps<Props>();

const yearsOfExperience = computed(() => {
  const today = Date.now();
  const dates = companies.map(company => ({ start: company.start_date, end: company.end_date }));

  if (!dates.length)
    return 0;

  const startDates = dates.map(date => date.start);
  const oldestStartDate = Math.min(...startDates);

  return differenceInCalendarYears(today, oldestStartDate);
});
</script>

<template>
  <div
    class="absolute right-[55px] top-20 flex flex-col justify-center items-center"
    style="line-height: 50px;"
  >
    <h2 class="font-bold text-[3.25rem]">
      {{ yearsOfExperience }}
    </h2>
    <p class="text-pink-500 font-semibold uppercase text-sm">
      {{ m['preview.years_of_experience']() }}
    </p>
  </div>
</template>
