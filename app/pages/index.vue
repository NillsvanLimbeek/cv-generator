<script setup lang="ts">
import { CARDS_CONFIG } from '~/contstants/cards-config';
import { getTechnologies } from '~/utils/api/technologies.fetcher';
import { getUser } from '~/utils/api/users.fetcher';

function fetchAppData() {
  const { data: user, suspense: userSuspense } = getUser();
  // const { data: companies, suspense: companiesSuspense } = getCompanies();
  const { data: technologies, suspense: technologiesSuspense } = getTechnologies();

  async function suspenseAll() {
    return await Promise.all([
      userSuspense(),
      // companiesSuspense(),
      technologiesSuspense(),
    ]);
  }

  return {
    user,
    // companies,
    technologies,
    suspense: suspenseAll,
  };
}

const { user, technologies, suspense } = fetchAppData();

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
      ? overlay.create(deleteModalComponent, { props: { onConfirm: e => console.log('confirm', e) } })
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
        :companies="[]"
        :technologies
        @add="card.modal.open()"
        @edit="card.modal.open({ item: $event })"
        @delete="card.deleteModal?.open({ item: $event })"
      />
    </aside>

    <main class="flex-1 h-full">
      <ResumePreview :user />
    </main>
  </div>
</template>
