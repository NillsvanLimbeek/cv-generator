<script setup lang="ts">
import type { User } from '~/models/user';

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

  <PreviewPage>
    <pre class="text-black">{{ JSON.stringify(user, null, 2) }}</pre>
  </PreviewPage>
</template>
