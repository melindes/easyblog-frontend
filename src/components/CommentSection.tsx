import { useState } from 'react';
import type { Comment } from '../types/Index';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import Button from './ui/Button';
import Alert  from './ui/Alert';

interface CommentSectionProps {
    articleId  : number;
    authorId   : number;
    comments   : Comment[] | undefined;
    onCommented: () => void;
}

const CommentSection = ({
    articleId,
    authorId,
    comments   = [],
    onCommented,
}: CommentSectionProps) => {
    const { user }                      = useAuth();
    const [content,  setContent]        = useState('');
    const [loading,  setLoading]        = useState(false);
    const [error,    setError]          = useState('');
    const [success,  setSuccess]        = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
        await api.post(`/articles/${articleId}/comments`, {
            content_comment: content,
        });
        console.log('Commentaire envoyé ✅');
        setContent('');
        setSuccess('Commentaire ajouté ✅');
        onCommented();
    } catch (err: any) {
        console.log(err.response?.data); // ← voir l'erreur exacte
        setError(err.response?.data?.message || 'Erreur');
    } finally {
        setLoading(false);
    }
};

    const isAuthor = user?.id === authorId;

    return (
        <div className="mt-8">
            <h3 className="text-xl font-bold mb-4">
                💬 Commentaires ({comments.length})
            </h3>

            {/* Formulaire commentaire */}
            {user && !isAuthor && (
                <form onSubmit={handleSubmit} className="mb-6">
                    {error   && <Alert message={error}   type="error"   />}
                    {success && <Alert message={success} type="success" />}

                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Votre commentaire..."
                        rows={3}
                        required
                        className="w-full border rounded-lg p-3 text-sm
                            focus:outline-none focus:ring-2 focus:ring-blue-500
                            mt-2 mb-2"
                    />
                    <Button type="submit" disabled={loading}>
                        {loading ? 'Envoi...' : 'Commenter'}
                    </Button>
                </form>
            )}

            {/* Message si auteur */}
            {user && isAuthor && (
                <div className="bg-yellow-50 text-yellow-700 p-3 rounded mb-4 text-sm">
                    ⚠️ Vous ne pouvez pas commenter votre propre article.
                </div>
            )}

            {/* Message si non connecté */}
            {!user && (
                <div className="bg-gray-50 text-gray-600 p-3 rounded mb-4 text-sm">
                    <a href="/login" className="text-blue-600 hover:underline">
                        Connectez-vous
                    </a>{' '}
                    pour commenter.
                </div>
            )}

            {/* Liste commentaires */}
            {comments.length === 0 ? (
                <p className="text-gray-500 text-sm">
                    Aucun commentaire pour le moment.
                </p>
            ) : (
                <div className="space-y-4">
                    {comments.map(comment => (
                        <div
                            key={comment.id}
                            className="bg-white p-4 rounded-lg shadow-sm border"
                        >
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-sm">
                                    👤 {comment.commentator?.name}
                                </span>
                                <span className="text-xs text-gray-400">
                                    {comment.created_at}
                                </span>
                            </div>
                            <p className="text-gray-700 text-sm">
                                {comment.content_comment}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CommentSection;