<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import type { CreateUser } from '~/models/user';
import { useQueryClient } from '@tanstack/vue-query';
import { USER_FIELDS } from '~/contstants/add-personal-info';
import { m } from '~/i18n/messages';
import { CreateUserSchema } from '~/models/user';
import { getMethodologies } from '~/utils/api/methodolgy.fetcher';
import { getTechnologies } from '~/utils/api/technologies.fetcher';
import { addUser, getUser, updateUser } from '~/utils/api/users.fetcher';

const emit = defineEmits<{ close: [boolean] }>();

const queryClient = useQueryClient();
const { data: user } = getUser();
const { mutate: add } = addUser();
const { mutate: update } = updateUser();

const { data: technologies } = getTechnologies();
const { data: methodologies } = getMethodologies();

const state = reactive<Partial<CreateUser>>({
  full_name: user.value?.full_name || undefined,
  email: user.value?.email || undefined,
  phone: user.value?.phone || undefined,
  location: user.value?.location || undefined,
  summary: user.value?.summary || undefined,
  linked_in: user.value?.linked_in || undefined,
  github: user.value?.github || undefined,
  position: user.value?.position || undefined,
  technologies: user.value?.technologies.map(technology => technology.id) || [],
});

async function onSubmit(event: FormSubmitEvent<CreateUser>) {
  const data = {
    ...event.data,
    technologies: Array.from(new Set(event.data.technologies)),
  };
  const options = {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      emit('close', true);
    },
  };

  if (user && !objectHasKeys(user)) {
    update({ ...data, id: user.value?.id || 0 }, options);
  }
  else {
    add(data, options);
  }
}

function getSelectItems(select: 'technologies' | 'methodologies') {
  if (select === 'technologies') {
    return technologies.value?.map(technology => ({ id: technology.id, label: technology.name }));
  }

  if (select === 'methodologies') {
    return methodologies.value?.map(methodology => ({ id: methodology.id, label: methodology.name }));
  }
}
</script>

<template>
  <ModalsBaseModal
    :title="objectHasKeys(user) ? m['user.title_edit']() : m['user.title']()"
    icon="lucide:user"
    @close="emit('close', true)"
  >
    <UForm
      :schema="CreateUserSchema"
      :state
      @submit="onSubmit"
    >
      <div class="grid grid-cols-2 gap-5 mb-5">
        <UFormField
          v-for="field in USER_FIELDS"
          :key="field.name"
          :label="field.label"
          :name="field.name"
          :required="field.required"
          :class="{ 'col-span-2': field.fullWidth }"
        >
          <div v-if="field.type === 'select'">
            <Select
              v-model="state[field.name]"
              :items="getSelectItems(field.name)"
            />
          </div>

          <UTextarea
            v-if="field.type === 'textarea'"
            v-model="state[field.name]"
            class="w-full"
            size="xl"
          />

          <UInput
            v-if="field.type === 'text' || field.type === 'url' || field.type === 'tel' || field.type === 'email'"
            v-model="state[field.name]"
            :type="field.type"
            size="xl"
            class="w-full"
          />
        </UFormField>
      </div>

      <div class="flex gap-3 mt-5 w-full justify-end">
        <UButton
          :label="m['forms.cancel']()"
          variant="outline"
          @click="emit('close', true)"
        />

        <UButton
          type="submit"
          :label="objectHasKeys(user) ? 'Update' : m['forms.submit']()"
          color="primary"
        />
      </div>
    </UForm>
  </ModalsBaseModal>
</template>
