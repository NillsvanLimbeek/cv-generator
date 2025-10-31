<script setup lang="ts">
import { LINKS } from './contstants/links';
</script>

<template>
  <UApp>
    <NuxtRouteAnnouncer />

    <UHeader title="CV Generator">
      <UNavigationMenu :items="LINKS" />
    </UHeader>

    <NuxtPage />
  </UApp>
</template>
