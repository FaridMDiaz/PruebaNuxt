import {process} from "std-env";
export const useAuth = () => {
    const config = useRuntimeConfig();
    const router = useRouter();
    const user = useState('user', () => null);
    const accessToken = useState('accessToken', () => null);
    const refreshToken = useState('refreshToken', () => null);
    const loading = useState('authLoading', () => false);
    const error = useState('authError', () => null);
    
    const initAuth = async () => {
        if (process.server) {
            const storedUser = localStorage.getItem('user');
            const storedAccessToken = localStorage.getItem('accessToken');
            const storedRefreshToken = localStorage.getItem('refreshToken');

            if (storedUser && storedAccessToken) {
                user.value = JSON.parse(storedUser);
                accessToken.value = storedAccessToken;
                refreshToken.value = storedRefreshToken;
            }
        }
    };

    const login = async (email, password) => {
        loading.value = true;
        error.value = null;

        try {
            const response = await $fetch(`${config.public.apiBase}/api/auth/login`, {
                method: 'POST',
                body: { email, password }
            })
            user.value = response.user;
            accessToken.value = response.accessToken;
            refreshToken.value = response.refreshToken;

            if (process.client) {
                localStorage.setItem('user', JSON.stringify(response.user));
                localStorage.setItem('accessToken', response.accessToken);
                localStorage.setItem('refreshToken', response.refreshToken);
            }
            await router.push('/dashboard');
        } catch (err) {
            const msg = err.data?.message || 'Login failed';
            error.value = err;
        } finally {
            loading.value = false;
        }
    };
    const logout = async () => {
        user.value = null
        accessToken.value = null
        refreshToken.value = null

        if(process.client) {
            localStorage.removeItem('user')
            localStorage.removeItem('accessToken')
            localStorage.removeItem('refreshToken')
        }

        await router.push('/login')
    }

    const isAuthenticated =  computed(() => !!user.value && !!accessToken.value)

    return {
        user,
        accessToken,
        loading,
        error,
        isAuthenticated,
        login,
        logout,
        initAuth
    }
}


