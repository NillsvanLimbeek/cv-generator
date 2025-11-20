<script setup lang="ts">
import type { User } from '~/models/user';
import { PERSONAL_INFORMATION_PREVIEW } from '~/contstants/add-personal-info';

interface Props {
  user: User | undefined;
}

defineProps<Props>();
</script>

<template>
  <div v-if="!user || !Object.keys(user).length">
    <UEmpty
      title="No preview yet"
      description="Fill in the sections on the left to see a preview of your resume"
    />
  </div>

  <UCard
    v-else
    class="w-full"
  >
    <template #header>
      <div class="flex gap-5 items-center py-3">
        <UIcon
          name="lucide:file-text"
          class="h-7 w-7"
        />

        <p class="text-2xl">
          Resume Preview
        </p>
      </div>
    </template>

    <h2 class="text-4xl font-bold mb-2">
      {{ user.full_name }}
    </h2>

    <ul class="grid grid-cols-3 gap-3">
      <li
        v-for="item in PERSONAL_INFORMATION_PREVIEW"
        :key="item.key"
        class="flex items-center gap-3"
      >
        <UIcon :name="item.icon" /> {{ user[item.key] || '-' }}
      </li>
    </ul>

    <USeparator class="my-5" />

    <h3 class="text-sm font-bold uppercase tracking-wide mb-2">
      Summary
    </h3>
    <p className="leading-relaxed">
      {{ user.summary }}
    </p>
  </UCard>
</template>
