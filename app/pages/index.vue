<script setup lang="ts">
import DeleteModal from '~/components/modals/DeleteModal.vue';
import { CARDS_CONFIG } from '~/contstants/cards-config';
import { getTechnologies } from '~/utils/api/technologies.fetcher';
import { getUser } from '~/utils/api/users.fetcher';

function fetchAppData() {
  const { data: personalInformation, suspense: personalSuspense } = getUser();
  // const { data: companies, suspense: companiesSuspense } = getCompanies();
  const { data: technologies, suspense: technologiesSuspense } = getTechnologies();

  async function suspenseAll() {
    return await Promise.all([
      personalSuspense(),
      // companiesSuspense(),
      technologiesSuspense(),
    ]);
  }

  return {
    personalInformation,
    // companies,
    technologies,
    suspense: suspenseAll,
  };
}

const { personalInformation, technologies, suspense } = fetchAppData();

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
        :personal-information="personalInformation"
        :companies="[]"
        :technologies
        @add="card.modal.open()"
        @edit="card.modal.open({ technology: $event })"
        @delete="card.deleteModal?.open({ item: $event })"
      />
    </aside>
    <ResumePreview :personal-information="personalInformation" />
  </div>
</template>
