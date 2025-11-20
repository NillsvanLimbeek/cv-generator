import type { UpdateUser } from '~~/app/models/user';
import { technologiesToUsers } from '~~/server/database/schema/technologies';

export default defineEventHandler<{ body: UpdateUser }>(async (event) => {
  const data = await readBody(event);

  const personalInformation = await useDrizzle()
    .update(tables.users)
    .set({ ...data })
    .where(eq(tables.users.email, data.email))
    .returning()
    .get();

  await useDrizzle()
    .delete(technologiesToUsers)
    .where(eq(technologiesToUsers.user_id, data.id));

  await useDrizzle().insert(technologiesToUsers).values(
    data.technologies.map(technology => ({
      user_id: personalInformation.id,
      technology_id: technology,
    })),
  );

  return personalInformation;
});
