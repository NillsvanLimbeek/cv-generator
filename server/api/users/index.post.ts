import type { CreateUser } from '~~/app/models/user';
import { technologiesToUsers } from '~~/server/database/schema/technologies';

export default defineEventHandler<{ body: CreateUser }>(async (event) => {
  const data = await readBody(event);

  const personalInformation = await useDrizzle()
    .insert(tables.users)
    .values({ ...data })
    .returning()
    .get();

  await useDrizzle().insert(technologiesToUsers).values(
    data.technologies.map(technology => ({
      user_id: personalInformation.id,
      technology_id: technology,
    })),
  );

  return personalInformation;
});
