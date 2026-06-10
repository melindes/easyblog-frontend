import { createContext, useContext, useState, useEffect } from 'react';
import type {User} from '../types/Index'
import api from '../api/axios';

interface AuthContextType {
    user       : User | null;
    token      : string | null;
    loading    : boolean;
    isReady    : boolean;
    register   : (name: string, email: string, password: string) => Promise<void>;
    login      : (email: string, password: string) => Promise<void>;
    logout     : () => Promise<void>;
    switchMode : () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user,    setUser]    = useState<User | null>(null);
    const [token,   setToken]   = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
        setToken(savedToken);
        // ✅ Récupérer le user depuis l'API
        api.get('/user')
            .then(res => setUser(res.data))
            .catch(() => {
                // Token invalide → supprimer
                localStorage.removeItem('token');
                setToken(null);
            });
    }
    setIsReady(true);
}, []);

    const register = async (name: string, email: string, password: string) => {
        setLoading(true);
        try {
            const res = await api.post('/register', { name, email, password });
            setToken(res.data.token);
            setUser(res.data.user);
            localStorage.setItem('token', res.data.token);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email: string, password: string) => {
        setLoading(true);
        try {
            const res = await api.post('/login', { email, password });
            setToken(res.data.token);
            setUser(res.data.user);
            localStorage.setItem('token', res.data.token);
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            await api.post('/logout');
        } finally {
            setToken(null);
            setUser(null);
            localStorage.removeItem('token');
        }
    };

    const switchMode = async () => {
    try {
        const res = await api.post('/switch-mode');
        setUser(res.data.user); // ← user bien mis à jour ?
        console.log('Nouveau mode :', res.data.user.mode);
    } catch (error: any) {
        throw new Error(error.response?.data?.message);
    }
};

    if (!isReady) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-gray-500">Chargement...</p>
            </div>
        );
    }

    return (
        <AuthContext.Provider value={{
            user, token, loading, isReady,
            register, login, logout, switchMode
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth doit être dans AuthProvider');
    return context;
};