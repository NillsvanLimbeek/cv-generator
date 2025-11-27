<script setup lang="ts">
import type { Company } from '~/models/company';
import type { User } from '~/models/user';

interface Props {
  user: User | undefined;
  companies: Company[] | undefined;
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

  <PreviewPage
    v-else
    class="bg-[url(/cover-image.jpg)] bg-cover relative"
  >
    <PreviewYearsOfExperience :companies />
    <PreviewNameAndTitle
      :full-name="user.full_name"
      :title="user.position"
    />
    <PreviewSummary :user />
  </PreviewPage>
</template>
