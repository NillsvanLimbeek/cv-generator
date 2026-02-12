import { copyTemplateAndRename, updatePlaceholders } from '~~/app/utils/api/fetcher.google';

interface Body {
  accessToken: string;
  values: Record<string, string>;
}

export default defineEventHandler<{ body: Body }>(async (event) => {
  const { values, accessToken } = await readBody(event);

  const { id } = await copyTemplateAndRename(accessToken, 'CV');
  await updatePlaceholders(accessToken, id, { full_name: 'Nills' });
});
