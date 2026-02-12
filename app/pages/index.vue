<script setup lang="ts">
import { CARDS_CONFIG } from '~/contstants/cards-config';
import { fetchAppData } from '~/utils/api/fetch-app-data';

const {
  user,
  companies,
  technologies,
  methodologies,
  education,
  certifications,
  suspense,
} = fetchAppData();

onServerPrefetch(async () => {
  await suspense();
});

const overlay = useOverlay();
const cards = CARDS_CONFIG.map((config) => {
  const { cardComponent, deleteModalComponent, modalComponent } = config;

  return {
    component: cardComponent,
    modal: overlay.create(modalComponent),
    deleteModal: deleteModalComponent
      ? overlay.create(deleteModalComponent)
      : null,
  };
});
</script>

<template>
  <div class="flex gap-5 p-5">
    <aside class="columns-lg">
      <component
        :is="card.component"
        v-for="(card, index) in cards"
        :key="index"
        :user="user"
        :companies
        :technologies
        :methodologies
        :education
        :certifications
        @add="card.modal.open()"
        @edit="card.modal.open({ item: $event })"
        @delete="card.deleteModal?.open({ item: $event })"
      />
    </aside>

    <main class="flex-1 h-full">
      <ResumePreview
        :user
        :companies
      />
    </main>
  </div>
</template>
