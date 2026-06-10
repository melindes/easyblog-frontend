import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { User } from '../types/Index';
import { useAuth } from '../context/AuthContext';
import api    from '../api/axios';
import Navbar from '../components/Navbar';
import Button from '../components/ui/Button';
import Alert  from '../components/ui/Alert';

const Admin = () => {
    const { user }                      = useAuth();
    const navigate                      = useNavigate();
    const [users,   setUsers]           = useState<User[]>([]);
    const [loading, setLoading]         = useState(false);
    const [error,   setError]           = useState('');
    const [success, setSuccess]         = useState('');

    // Vérifier que c'est bien un admin
    if (user?.role !== 'admin') {
        return (
            <div className="min-h-screen bg-gray-100">
                <Navbar />
                <div className="max-w-3xl mx-auto p-6">
                    <div className="bg-white rounded-lg shadow-md p-8 text-center">
                        <p className="text-4xl mb-4">🚫</p>
                        <h2 className="text-xl font-bold mb-2">
                            Accès refusé
                        </h2>
                        <p className="text-gray-500 mb-4">
                            Cette page est réservée aux administrateurs.
                        </p>
                        <Button onClick={() => navigate('/')}>
                            Retour à l'accueil
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    // Charger les utilisateurs
    const fetchUsers = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await api.get('/admin/users');
            setUsers(res.data.users);
        } catch (err: any) {
            setError('Erreur lors du chargement');
        } finally {
            setLoading(false);
        }
    };

    // Bloquer mode auteur
    const handleBlock = async (userId: number) => {
        if (!confirm('Bloquer le mode auteur de cet utilisateur ?')) return;
        setError('');
        setSuccess('');
        try {
            const res = await api.post(`/admin/users/${userId}/block-author`);
            setSuccess(res.data.message);
            fetchUsers();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erreur');
        }
    };

    // Débloquer mode auteur
    const handleUnblock = async (userId: number) => {
        setError('');
        setSuccess('');
        try {
            const res = await api.post(`/admin/users/${userId}/unblock-author`);
            setSuccess(res.data.message);
            fetchUsers();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erreur');
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <div className="max-w-5xl mx-auto p-6">

                {/* Header */}
                <div className="mb-6">
                    <h2 className="text-2xl font-bold">👑 Administration</h2>
                    <p className="text-gray-500 text-sm">
                        Gérez les utilisateurs de Easy Blog
                    </p>
                </div>

                {/* Messages */}
                {error   && (
                    <div className="mb-4">
                        <Alert message={error} type="error" />
                    </div>
                )}
                {success && (
                    <div className="mb-4">
                        <Alert message={success} type="success" />
                    </div>
                )}

                {/* Statistiques */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    {[
                        {
                            label : 'Total utilisateurs',
                            count : users.length,
                            color : 'bg-blue-100 text-blue-800',
                        },
                        {
                            label : 'Mode auteur',
                            count : users.filter(u => u.mode === 'author').length,
                            color : 'bg-green-100 text-green-800',
                        },
                        {
                            label : 'Bloqués',
                            count : users.filter(u => u.is_blocked).length,
                            color : 'bg-red-100 text-red-800',
                        },
                    ].map(stat => (
                        <div
                            key={stat.label}
                            className={`p-4 rounded-lg text-center ${stat.color}`}
                        >
                            <p className="text-3xl font-bold">{stat.count}</p>
                            <p className="text-sm">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Liste utilisateurs */}
                {loading ? (
                    <div className="text-center py-10">
                        <p className="text-gray-500">Chargement...</p>
                    </div>
                ) : users.length === 0 ? (
                    <div className="text-center py-10 bg-white rounded-lg shadow">
                        <p className="text-4xl mb-2">👥</p>
                        <p className="text-gray-500">Aucun utilisateur</p>
                    </div>
                ) : (
                    <div className="bg-white rounded-lg shadow-md overflow-hidden">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="p-4 text-left text-sm font-medium text-gray-600">
                                        Utilisateur
                                    </th>
                                    <th className="p-4 text-left text-sm font-medium text-gray-600">
                                        Rôle
                                    </th>
                                    <th className="p-4 text-left text-sm font-medium text-gray-600">
                                        Mode
                                    </th>
                                    <th className="p-4 text-left text-sm font-medium text-gray-600">
                                        Statut
                                    </th>
                                    <th className="p-4 text-left text-sm font-medium text-gray-600">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {users.map(u => (
                                    <tr key={u.id} className="hover:bg-gray-50">

                                        {/* Infos */}
                                        <td className="p-4">
                                            <p className="font-medium text-sm">
                                                {u.name}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {u.email}
                                            </p>
                                        </td>

                                        {/* Rôle */}
                                        <td className="p-4">
                                            <span className={`
                                                px-2 py-1 rounded-full text-xs font-medium
                                                ${u.role === 'admin'
                                                    ? 'bg-purple-100 text-purple-800'
                                                    : 'bg-gray-100 text-gray-800'
                                                }
                                            `}>
                                                {u.role === 'admin' ? '👑 Admin' : '👤 User'}
                                            </span>
                                        </td>

                                        {/* Mode */}
                                        <td className="p-4">
                                            <span className={`
                                                px-2 py-1 rounded-full text-xs font-medium
                                                ${u.mode === 'author'
                                                    ? 'bg-blue-100 text-blue-800'
                                                    : 'bg-gray-100 text-gray-800'
                                                }
                                            `}>
                                                {u.mode === 'author'
                                                    ? '✍️ Auteur'
                                                    : '👁️ Lecteur'
                                                }
                                            </span>
                                        </td>

                                        {/* Statut */}
                                        <td className="p-4">
                                            <span className={`
                                                px-2 py-1 rounded-full text-xs font-medium
                                                ${u.is_blocked
                                                    ? 'bg-red-100 text-red-800'
                                                    : 'bg-green-100 text-green-800'
                                                }
                                            `}>
                                                {u.is_blocked ? '🔒 Bloqué' : '✅ Actif'}
                                            </span>
                                        </td>

                                        {/* Actions */}
                                        <td className="p-4">
                                            {u.role !== 'admin' && (
                                                u.is_blocked ? (
                                                    <Button
                                                        variant="success"
                                                        onClick={() => handleUnblock(u.id)}
                                                    >
                                                        Débloquer
                                                    </Button>
                                                ) : (
                                                    <Button
                                                        variant="danger"
                                                        onClick={() => handleBlock(u.id)}
                                                    >
                                                        Bloquer auteur
                                                    </Button>
                                                )
                                            )}
                                        </td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Admin;