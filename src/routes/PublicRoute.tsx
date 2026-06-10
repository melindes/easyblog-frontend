import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
    const { token, isReady } = useAuth();

    // Attendre que le token soit lu
    if (!isReady) return null;

    // Si token valide → rediriger
    if (token) return <Navigate to="/" replace />;

    return <>{children}</>;
};

export default PublicRoute;