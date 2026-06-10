import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Article } from '../types/Index';
import { useAuth } from '../context/AuthContext';
import api    from '../api/axios';
import Navbar from '../components/Navbar';
import Button from '../components/ui/Button';
import Alert  from '../components/ui/Alert';

const Dashboard = () => {
    const { user }                        = useAuth();
    const navigate                        = useNavigate();
    const [articles, setArticles]         = useState<Article[]>([]);
    const [loading,  setLoading]          = useState(false);
    const [error,    setError]            = useState('');
    const [success,  setSuccess]          = useState('');

    // Charger mes articles
    const fetchMyArticles = async () => {
        setLoading(true);
        setError('');
        try {
            const res = await api.get('/articles/my');
            setArticles(res.data.articles);
        } catch (err: any) {
            setError('Erreur lors du chargement');
        } finally {
            setLoading(false);
        }
    };

    // Supprimer un article
    const deleteArticle = async (id: number) => {
        if (!confirm('Supprimer cet article ?')) return;
        try {
            await api.delete(`/articles/${id}`);
            setSuccess('Article supprimé ✅');
            fetchMyArticles();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erreur');
        }
    };

    // Changer visibilité
    const toggleVisibility = async (article: Article) => {
        try {
            await api.put(`/articles/${article.id}`, {
                visibility: article.visibility === 'public' ? 'private' : 'public'
            });
            setSuccess('Visibilité modifiée ✅');
            fetchMyArticles();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erreur');
        }
    };

    useEffect(() => {
        fetchMyArticles();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <div className="max-w-5xl mx-auto p-6">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-2xl font-bold">
                            Dashboard
                        </h2>
                        <p className="text-gray-500 text-sm">
                            Gérez vos articles
                        </p>
                    </div>
                    {user?.mode === 'author' && (
                        <Button onClick={() => navigate('/articles/create')}>
                            + Nouvel article
                        </Button>
                    )}
                </div>

                {/* Messages */}
                {error   && <Alert message={error}   type="error"   />}
                {success && <Alert message={success} type="success" />}

                {/* Statistiques */}
                <div className="grid grid-cols-3 gap-4 mb-6 mt-4">
                    {[
                        {
                            label : 'Total articles',
                            count : articles.length,
                            color : 'bg-blue-100 text-blue-800',
                        },
                        {
                            label : 'Articles publics',
                            count : articles.filter(a => a.visibility === 'public').length,
                            color : 'bg-green-100 text-green-800',
                        },
                        {
                            label : 'Articles privés',
                            count : articles.filter(a => a.visibility === 'private').length,
                            color : 'bg-gray-100 text-gray-800',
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

                {/* Liste articles */}
                {loading ? (
                    <div className="text-center py-10">
                        <p className="text-gray-500">Chargement...</p>
                    </div>
                ) : articles.length === 0 ? (
                    <div className="text-center py-10 bg-white rounded-lg shadow">
                        <p className="text-4xl mb-2">📭</p>
                        <p className="text-gray-500 mb-4">
                            Vous n'avez pas encore d'articles
                        </p>
                        {user?.mode === 'author' && (
                            <Button onClick={() => navigate('/articles/create')}>
                                Écrire mon premier article
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="space-y-4">
                        {articles.map(article => (
                            <div
                                key={article.id}
                                className="bg-white rounded-lg shadow-md p-6"
                            >
                                {/* Header article */}
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h3
                                            onClick={() => navigate(`/articles/${article.id}`)}
                                            className="text-lg font-bold text-gray-800
                                                hover:text-blue-600 cursor-pointer"
                                        >
                                            {article.title}
                                        </h3>
                                        <p className="text-sm text-gray-500 mt-1">
                                            📅 {article.created_at}
                                        </p>
                                    </div>

                                    {/* Badge visibilité */}
                                    <span className={`
                                        px-2 py-1 rounded-full text-xs font-medium
                                        ${article.visibility === 'public'
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-gray-100 text-gray-800'
                                        }
                                    `}>
                                        {article.visibility === 'public'
                                            ? '🌍 Public'
                                            : '🔒 Privé'
                                        }
                                    </span>
                                </div>

                                {/* Stats */}
                                <div className="flex gap-4 text-sm text-gray-500 mb-4">
                                    <span>👁️ {article.count_view} vues</span>
                                    <span>❤️ {article.likes_count} likes</span>
                                    <span>💬 {article.comments?.length ?? 0} commentaires</span>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2 flex-wrap">
                                    {/* Voir */}
                                    <Button
                                        variant="secondary"
                                        onClick={() => navigate(`/articles/${article.id}`)}
                                    >
                                        👁️ Voir
                                    </Button>

                                    {/* Modifier */}
                                    <Button
                                        variant="warning"
                                        onClick={() => navigate(`/articles/${article.id}/edit`)}
                                    >
                                        ✏️ Modifier
                                    </Button>

                                    {/* Toggle visibilité */}
                                    <Button
                                        variant="secondary"
                                        onClick={() => toggleVisibility(article)}
                                    >
                                        {article.visibility === 'public'
                                            ? '🔒 Rendre privé'
                                            : '🌍 Rendre public'
                                        }
                                    </Button>

                                    {/* Gérer accès si privé */}
                                    {article.visibility === 'private' && (
                                        <Button
                                            variant="secondary"
                                            onClick={() => navigate(`/articles/${article.id}/access`)}
                                        >
                                            🔑 Gérer accès
                                        </Button>
                                    )}

                                    {/* Supprimer */}
                                    <Button
                                        variant="danger"
                                        onClick={() => deleteArticle(article.id)}
                                    >
                                        🗑️ Supprimer
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
};

export default Dashboard;