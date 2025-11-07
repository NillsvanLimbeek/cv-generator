<script setup lang="ts">
import { CARDS_CONFIG } from '~/contstants/cards-config';
import { getCompanies } from '~/utils/api/companies.fetcher';
import { getPersonalInformation } from '~/utils/api/personal-information.fetcher';

function fetchAppData() {
  const { data: personalInformation, suspense: personalSuspense } = getPersonalInformation();
  // const { data: companies, suspense: companiesSuspense } = getCompanies();

  async function suspenseAll() {
    return await Promise.all([
      personalSuspense(),
      // companiesSuspense(),
    ]);
  }

  return {
    personalInformation,
    // companies,
    suspense: suspenseAll,
  };
}

const { personalInformation, suspense } = fetchAppData();

onServerPrefetch(async () => {
  await suspense();
});

const overlay = useOverlay();
const cards = CARDS_CONFIG.map(config => ({
  component: config.cardComponent,
  modal: overlay.create(config.modalComponent),
  event: config.event,
}));
</script>

<template>
  <div class="flex gap-5 p-5">
    <aside class="columns-lg ">
      <component
        :is="card.component"
        v-for="(card, index) in cards"
        :key="index"
        :personal-information="personalInformation"
        :companies="[]"
        @[card.event]="card.modal.open()"
      />
    </aside>

    <ResumePreview :personal-information="personalInformation" />
  </div>
</template>
