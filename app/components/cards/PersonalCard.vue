<script setup lang="ts">
import type { User } from '~/models/user';
import { PERSONAL_TRANSLATIONS } from '~/contstants/add-personal-info';
import { m } from '~/i18n/messages';

interface Props {
  user: User | null;
}

const { user } = defineProps<Props>();
const emit = defineEmits<{ (event: 'add'): void }>();

function transformUser(user: User): Record<string, any> {
  const excludeKeys = ['id', 'created_at', 'updated_at', 'type', 'technologies'];
  const result: Record<string, any> = {};

  let summaryValue = null;
  let summaryKey = null;

  for (const key in user) {
    if (excludeKeys.includes(key)) {
      continue;
    }

    const translatedKey = PERSONAL_TRANSLATIONS[key] || key;

    // save the summary so it goes last on the list
    if (key === 'summary') {
      summaryKey = translatedKey;
      summaryValue = user[key];
      continue;
    }

    result[translatedKey] = user[key as keyof User] || '-';
  }

  if (summaryKey !== null) {
    result[summaryKey] = summaryValue;
  }

  return result;
}
</script>

<template>
  <CardsCollapsibleCardBase
    :title="m['side_menu.personal_card']()"
    :button="!user || !Object.keys(user).length ? 'Add' : 'Edit'"
    icon="lucide:user"
    @click="emit('add')"
  >
    <div v-if="!user || !Object.keys(user).length">
      <UEmpty
        :title="m['personal_information_card.empty_title']()"
        :description="m['personal_information_card.empty_description']()"
      />
    </div>

    <div
      v-else
      class="grid grid-cols-2 gap-3"
    >
      <div
        v-for="[key, value] in Object.entries(transformUser(user))"
        :key="key"
        class="mb-2"
        :class="{ 'col-span-2': key === 'summary' }"
      >
        <p class="text-xs font-medium uppercase tracking-wide">
          {{ key }}
        </p>
        <p class="text-sm ">
          {{ value }}
        </p>
      </div>

      <div class="col-span-2">
        <p class="text-xs font-medium uppercase tracking-wide mb-2">
          Technologies
        </p>

        <div class="flex gap-3">
          <UBadge
            v-for="technology in user.technologies"
            :key="technology.id"
          >
            {{ technology.name }}
          </UBadge>
        </div>
      </div>
    </div>
  </CardsCollapsibleCardBase>
</template>
