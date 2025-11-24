import type { User } from '~~/app/models/user';

export default eventHandler(async (): Promise<User> => {
  const user = await useDrizzle().query.users.findFirst({
    with: {
      technologies_to_users: {
        with: {
          technology: true,
        },
      },
    },
  });

  if (!user) {
    throw createError('no user found');
  }

  return {
    id: user.id,
    created_at: user.created_at,
    updated_at: user.updated_at,
    type: 'user' as const,

    full_name: user.full_name,
    email: user.email,
    location: user.location,
    phone: user.phone,
    position: user.position,
    summary: user.summary,
    github: user.github,
    linked_in: user.linked_in,

    technologies: user.technologies_to_users.map(technology => ({
      ...technology.technology,
      type: 'technology',
    })),
  };
});
