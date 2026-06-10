import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api    from '../api/axios';
import Navbar from '../components/Navbar';
import Button from '../components/ui/Button';
import Alert  from '../components/ui/Alert';
import Input  from '../components/ui/Input';

interface AccessUser {
    id   : number;
    name : string;
    email: string;
}

const ArticleAccess = () => {
    const { id }                          = useParams();
    const navigate                        = useNavigate();
    const [email,    setEmail]            = useState('');
    const [users,    setUsers]            = useState<AccessUser[]>([]);
    const [loading,  setLoading]          = useState(false);
    const [error,    setError]            = useState('');
    const [success,  setSuccess]          = useState('');

    // Charger les utilisateurs ayant accès
    const fetchAccess = async () => {
        try {
            const res = await api.get(`/articles/${id}/access`);
            setUsers(res.data.users);
        } catch (err: any) {
            setError('Erreur lors du chargement');
        }
    };

    // Donner accès par email
    const handleGrantAccess = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        try {
            await api.post(`/articles/${id}/access`, { email });
            setSuccess('Accès accordé avec succès ✅');
            setEmail('');
            fetchAccess();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erreur');
        } finally {
            setLoading(false);
        }
    };

    // Révoquer accès
    const handleRevokeAccess = async (userId: number) => {
        if (!confirm('Révoquer l\'accès de cet utilisateur ?')) return;
        try {
            await api.delete(`/articles/${id}/access/${userId}`);
            setSuccess('Accès révoqué ✅');
            fetchAccess();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erreur');
        }
    };

    useEffect(() => {
        fetchAccess();
    }, [id]);

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <div className="max-w-3xl mx-auto p-6">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">🔑 Gérer les accès</h2>
                    <Button
                        variant="secondary"
                        onClick={() => navigate(`/articles/${id}`)}
                    >
                        ← Retour à l'article
                    </Button>
                </div>

                {/* Messages */}
                {error   && <Alert message={error}   type="error"   />}
                {success && <Alert message={success} type="success" />}

                {/* Formulaire donner accès */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <h3 className="text-lg font-bold mb-4">
                        ➕ Donner accès à un utilisateur
                    </h3>
                    <form onSubmit={handleGrantAccess} className="flex gap-3">
                        <div className="flex-1">
                            <Input
                                label="Email de l'utilisateur"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="utilisateur@gmail.com"
                                required
                            />
                        </div>
                        <div className="flex items-end">
                            <Button type="submit" disabled={loading}>
                                {loading ? 'Envoi...' : 'Donner accès'}
                            </Button>
                        </div>
                    </form>
                </div>

                {/* Liste utilisateurs avec accès */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-bold mb-4">
                        👥 Utilisateurs ayant accès ({users.length})
                    </h3>

                    {users.length === 0 ? (
                        <p className="text-gray-500 text-sm">
                            Aucun utilisateur désigné pour le moment.
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {users.map(user => (
                                <div
                                    key={user.id}
                                    className="flex justify-between items-center
                                        p-3 bg-gray-50 rounded-lg"
                                >
                                    <div>
                                        <p className="font-medium text-sm">
                                            👤 {user.name}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {user.email}
                                        </p>
                                    </div>
                                    <Button
                                        variant="danger"
                                        onClick={() => handleRevokeAccess(user.id)}
                                    >
                                        Révoquer
                                    </Button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default ArticleAccess;