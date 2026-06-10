import { useEffect } from 'react';
import useAuthStore from '../store/useAuthStore';
import api from '../api/axiosInstance';

function AuthInitializer({ children }) {
    const { setAuthData, clearUser, setLoading } = useAuthStore();
    
    useEffect(() => {
        setLoading(true);
       
        api.get('/users/auth/me')
            .then(res => setAuthData(res.data))
            .catch(() => clearUser())
            .finally(() => setLoading(false));

    }, []);

    return children;
}

export default AuthInitializer;