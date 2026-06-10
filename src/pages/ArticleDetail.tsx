import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Article } from '../types/Index';
import { useAuth } from '../context/AuthContext';
import api            from '../api/axios';
import Navbar         from '../components/Navbar';
import CommentSection from '../components/CommentSection';
import Button         from '../components/ui/Button';
import Alert          from '../components/ui/Alert';

const ArticleDetail = () => {
    const { id }                        = useParams();
    const navigate                      = useNavigate();
    const { user }                      = useAuth();
    const [article,  setArticle]        = useState<Article | null>(null);
    const [loading,  setLoading]        = useState(false);
    const [error,    setError]          = useState('');
    const [likeMsg,  setLikeMsg]        = useState('');
    const [likeErr,  setLikeErr]        = useState('');

    // Charger l'article
    const fetchArticle = async () => {
    setLoading(true);
    setError('');
    try {
        const res = await api.get(`/articles/${id}`);
        console.log('Réponse :', res.data);

        // ✅ Gérer les deux cas
        const articleData = res.data.data ?? res.data;
        setArticle(articleData);
    } catch (err: any) {
        setError(err.response?.data?.message || 'Erreur');
    } finally {
        setLoading(false);
    }
};

    // Liker l'article
    const handleLike = async () => {
        setLikeMsg('');
        setLikeErr('');
        try {
            const res = await api.post(`/articles/${id}/like`);
            setLikeMsg(res.data.message);
            fetchArticle();
        } catch (err: any) {
            setLikeErr(err.response?.data?.message || 'Erreur');
        }
    };

    useEffect(() => {
        fetchArticle();
    }, [id]);

    const isAuthor = user?.id === article?.author?.id;

    if (loading) return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className="text-center py-20">
                <p className="text-gray-500">Chargement...</p>
            </div>
        </div>
    );

    if (error) return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className="max-w-3xl mx-auto p-6">
                <Alert message={error} type="error" />
                <button
                    onClick={() => navigate('/')}
                    className="text-blue-600 hover:underline mt-4 block"
                >
                    ← Retour aux articles
                </button>
            </div>
        </div>
    );

    if (!article) return null;

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <div className="max-w-3xl mx-auto p-6">

                {/* Retour */}
                <button
                    onClick={() => navigate('/')}
                    className="text-blue-600 hover:underline text-sm mb-4 block"
                >
                    ← Retour aux articles
                </button>

                {/* Article */}
                <div className="bg-white rounded-lg shadow-md p-8">

                    {/* Header */}
                    <div className="mb-6">
                        <div className="flex justify-between items-start mb-2">
                            <h1 className="text-3xl font-bold text-gray-800">
                                {article.title}
                            </h1>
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

                        <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span>
                                ✍️ Par <strong>{article.author?.name}</strong>
                            </span>
                            <span>📅 {article.created_at}</span>
                            <span>👁️ {article.count_view} vues</span>
                        </div>
                    </div>

                    {/* Contenu */}
                    <div className="prose max-w-none text-gray-700 leading-relaxed mb-8">
                        {article.content}
                    </div>

                    {/* Actions */}
                    <div className="border-t pt-4 flex items-center gap-4">

                        {/* Like */}
                        <div className="flex flex-col gap-1">
                            <Button
                                variant={isAuthor ? 'secondary' : 'danger'}
                                onClick={handleLike}
                                disabled={isAuthor || !user}
                            >
                                ❤️ {article.likes_count} Likes
                            </Button>
                            {likeMsg && (
                                <Alert message={likeMsg} type="success" />
                            )}
                            {likeErr && (
                                <Alert message={likeErr} type="error" />
                            )}
                        </div>

                        {/* Modifier si auteur */}
                        {isAuthor && (
                            <Button
                                variant="warning"
                                onClick={() => navigate(`/articles/${id}/edit`)}
                            >
                                ✏️ Modifier
                            </Button>
                        )}

                        {/* Donner accès si auteur + article privé */}
                        {isAuthor && article.visibility === 'private' && (
                            <Button
                                variant="secondary"
                                onClick={() => navigate(`/articles/${id}/access`)}
                            >
                                🔑 Gérer accès
                            </Button>
                        )}

                    </div>

                </div>

                {/* Commentaires */}
                <CommentSection
                    articleId={article.id}
                    authorId={article.author?.id}
                     comments={article.comments ?? []}
                    onCommented={fetchArticle}
                />

            </div>
        </div>
    );
};

export default ArticleDetail;