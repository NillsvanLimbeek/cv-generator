<script setup lang="ts">
import type { User } from '~/models/user';

interface Props {
  user: User;
}

defineProps<Props>();
</script>

<template>
  <div class="text-black absolute top-172">
    <h2 class="text-2xl font-bold uppercase">
      Over {{ user.full_name.split(' ')[0] }}
    </h2>

    <p class="w-[95%] text-sm font-light">
      {{ user.summary }}
    </p>
  </div>
</template>
