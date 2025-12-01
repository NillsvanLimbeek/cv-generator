export default defineNuxtRouteMiddleware(async (to) => {
  const guestRoutes = ['/signin', '/signup'];
  const publicRoutes = ['/about'];

  const auth = useAuth();
  const session = await auth.getSession({
    fetchOptions: {
      headers: import.meta.server ? useRequestHeaders(['cookie']) : undefined,
    },
  });

  if (session) {
    if (guestRoutes.includes(to.path)) {
      return navigateTo('/');
    }
  }
  else {
    if (!publicRoutes.includes(to.path) && !guestRoutes.includes(to.path)) {
      return navigateTo({
        path: '/sigin',
        query: {
          redirect: to.fullPath,
        },
      });
    }
  }
});
