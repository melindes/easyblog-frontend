import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Article } from '../types/Index';
import { useAuth } from '../context/AuthContext';
import api    from '../api/axios';
import Navbar from '../components/Navbar';
import Button from '../components/ui/Button';
import Input  from '../components/ui/Input';
import Alert  from '../components/ui/Alert';

const EditArticle = () => {
    const { id }                          = useParams();
    const navigate                        = useNavigate();
    const { user }                        = useAuth();
    const [article,     setArticle]       = useState<Article | null>(null);
    const [title,       setTitle]         = useState('');
    const [content,     setContent]       = useState('');
    const [visibility,  setVisibility]    = useState<'public' | 'private'>('public');
    const [loading,     setLoading]       = useState(false);
    const [saving,      setSaving]        = useState(false);
    const [error,       setError]         = useState('');

    // Charger l'article
    const fetchArticle = async () => {
        setLoading(true);
        try {
            const res = await api.get(`/articles/${id}`);
            const data = res.data.data ?? res.data;
            setArticle(data);
            setTitle(data.title);
            setContent(data.content);
            setVisibility(data.visibility);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Erreur');
        } finally {
            setLoading(false);
        }
    };

    // Soumettre les modifications
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSaving(true);

        try {
            await api.put(`/articles/${id}`, {
                title,
                content,
                visibility,
            });
            navigate(`/articles/${id}`);
        } catch (err: any) {
            setError(
                err.response?.data?.message || 'Erreur lors de la modification'
            );
        } finally {
            setSaving(false);
        }
    };

    useEffect(() => {
        fetchArticle();
    }, [id]);

    // Vérifier que c'est bien l'auteur
    if (article && user?.id !== article.author?.id) {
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
                            Vous n'êtes pas l'auteur de cet article.
                        </p>
                        <Button onClick={() => navigate('/')}>
                            Retour à l'accueil
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    if (loading) return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />
            <div className="text-center py-20">
                <p className="text-gray-500">Chargement...</p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <div className="max-w-3xl mx-auto p-6">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">✏️ Modifier l'article</h2>
                    <Button
                        variant="secondary"
                        onClick={() => navigate(`/articles/${id}`)}
                    >
                        Annuler
                    </Button>
                </div>

                {/* Formulaire */}
                <div className="bg-white rounded-lg shadow-md p-8">

                    {error && (
                        <div className="mb-4">
                            <Alert message={error} type="error" />
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Titre */}
                        <Input
                            label="Titre de l'article"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Titre..."
                            required
                        />

                        {/* Contenu */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-700">
                                Contenu
                            </label>
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="Contenu de l'article..."
                                rows={12}
                                required
                                className="w-full border border-gray-300 rounded-lg p-3
                                    text-sm focus:outline-none focus:ring-2
                                    focus:ring-blue-500"
                            />
                        </div>

                        {/* Visibilité */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-medium text-gray-700">
                                Visibilité
                            </label>
                            <div className="flex gap-4">
                                {[
                                    {
                                        value : 'public',
                                        label : '🌍 Public',
                                        desc  : 'Visible par tous'
                                    },
                                    {
                                        value : 'private',
                                        label : '🔒 Privé',
                                        desc  : 'Visible par les personnes désignées'
                                    },
                                ].map(option => (
                                    <div
                                        key={option.value}
                                        onClick={() => setVisibility(
                                            option.value as 'public' | 'private'
                                        )}
                                        className={`
                                            flex-1 p-4 rounded-lg border-2
                                            cursor-pointer transition-colors duration-200
                                            ${visibility === option.value
                                                ? 'border-blue-600 bg-blue-50'
                                                : 'border-gray-200 hover:border-gray-300'
                                            }
                                        `}
                                    >
                                        <p className="font-medium">{option.label}</p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {option.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Boutons */}
                        <div className="flex gap-3 pt-4">
                            <Button
                                type="submit"
                                disabled={saving}
                                fullWidth
                            >
                                {saving ? 'Sauvegarde...' : '💾 Sauvegarder'}
                            </Button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditArticle;