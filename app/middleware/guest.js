export default defineNuxtRouteMiddleware(async (to, from) => {
    const { isAuthenticated, initAuth } = useAuth();
    initAuth();

    if (isAuthenticated.value) {
        return navigateTo('/dashboard');
    }
});