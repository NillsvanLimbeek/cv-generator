<script setup lang="ts">
import type { PersonalInformation } from '~/models/personal-information';
import { PERSONAL_TRANSLATIONS } from '~/contstants/personal-info';
import { m } from '~/i18n/messages';

interface Props {
  personalInformation: PersonalInformation | null;
}

const { personalInformation: personalInfo } = defineProps<Props>();
const emit = defineEmits<{ (event: 'add-personal-information'): void }>();

function transformUser(personalInformation: PersonalInformation): Record<string, any> {
  const excludeKeys = ['id', 'created_at', 'updated_at'];
  const result: Record<string, any> = {};

  let summaryValue = null;
  let summaryKey = null;

  for (const key in personalInformation) {
    if (excludeKeys.includes(key)) {
      continue;
    }

    const translatedKey = PERSONAL_TRANSLATIONS[key] || key;

    // save the summary so it goes last on the list
    if (key === 'summary') {
      summaryKey = translatedKey;
      summaryValue = personalInformation[key];
      continue;
    }

    result[translatedKey] = personalInformation[key as keyof PersonalInformation] || '-';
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
    :button="personalInfo ? 'Edit' : 'Add'"
    icon="lucide:user"
    @click="emit('add-personal-information')"
  >
    <div v-if="!personalInfo">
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
        v-for="[key, value] in Object.entries(transformUser(personalInfo))"
        :key="key"
        class="mb-2"
      >
        <p class="text-xs font-medium uppercase tracking-wide">
          {{ key }}
        </p>
        <p class="text-sm ">
          {{ value }}
        </p>
      </div>
    </div>
  </CardsCollapsibleCardBase>
</template>
