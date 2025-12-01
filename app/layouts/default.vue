<script setup lang="ts">
import { LINKS } from '~/contstants/links';
</script>

<template>
  <UApp>
    <UHeader title="CV Generator">
      <UNavigationMenu :items="LINKS" />
    </UHeader>

    <slot />
  </UApp>
</template>
