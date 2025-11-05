<script setup lang="ts">
import { CARDS_CONFIG } from '~/contstants/cards-config';
import { getPersonalInformation } from '~/utils/api/personal-information.fetcher';

const { data: personalInformation, suspense } = getPersonalInformation();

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
        @[card.event]="card.modal.open()"
      />
    </aside>

    <ResumePreview :personal-information="personalInformation" />
  </div>
</template>
