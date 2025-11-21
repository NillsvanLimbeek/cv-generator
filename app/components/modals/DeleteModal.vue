<script setup lang="ts" generic="T extends {id: string; type: 'technology'|'methodology'|'company'; name: string}">
import { useQueryClient } from '@tanstack/vue-query';
import { m } from '~/i18n/messages';
import { removeCompany } from '~/utils/api/companies.fetcher';
import { removeMethodology } from '~/utils/api/methodolgy.fetcher';
import { removeTechnology } from '~/utils/api/technologies.fetcher';

interface Props {
  item: T;
}

const { item } = defineProps<Props>();
const emit = defineEmits<{ close: [boolean] }>();

const queryClient = useQueryClient();
const { mutate: technology } = removeTechnology();
const { mutate: methodology } = removeMethodology();
const { mutate: company } = removeCompany();

function deleteAppData(item: T) {
  if (item.type === 'technology') {
    technology(item.id, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['technologies'] });
        emit('close', true);
      },
    });
  }

  if (item.type === 'methodology') {
    methodology(item.id, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['methodologies'] });
        emit('close', true);
      },
    });
  }

  if (item.type === 'company') {
    company(item.id, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['companies'] });
        emit('close', true);
      },
    });
  }
}
</script>

<template>
  <ModalsBaseModal
    icon="lucide:trash"
    :title="m['delete.title']({ name: item.name })"
  >
    <p>{{ m['delete.are_you_sure']({ name: item.name }) }}</p>
    <p>{{ m['delete.permanent']() }}</p>

    <div class="flex gap-3 mt-5 w-full justify-end">
      <UButton
        :label="m['forms.cancel']()"
        variant="outline"
        @click="emit('close', true)"
      />

      <UButton
        type="submit"
        :label="m['forms.submit']()"
        color="primary"
        @click="() => deleteAppData(item)"
      />
    </div>
  </ModalsBaseModal>
</template>
