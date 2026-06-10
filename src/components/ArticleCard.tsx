import { useNavigate } from 'react-router-dom';
import type { Article } from '../types/Index';
import { useAuth } from '../context/AuthContext';

interface ArticleCardProps {
    article     : Article;
    onLike     ?: (id: number) => void;
}

const ArticleCard = ({ article, onLike }: ArticleCardProps) => {
    const navigate    = useNavigate();
    const { user }    = useAuth();

    const isAuthor = user?.id === article.author?.id;

    return (
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">

            {/* Header */}
            <div className="flex justify-between items-start mb-3">
                <div>
                    <h2
                        onClick={() => navigate(`/articles/${article.id}`)}
                        className="text-xl font-bold text-gray-800 hover:text-blue-600 cursor-pointer"
                    >
                        {article.title}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Par <span className="font-medium">{article.author?.name}</span>
                        {' · '}{article.created_at}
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
                    {article.visibility === 'public' ? '🌍 Public' : '🔒 Privé'}
                </span>
            </div>

            {/* Contenu aperçu */}
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {article.content}
            </p>

            {/* Footer */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-gray-500">

                    {/* Vues */}
                    <span>👁️ {article.count_view} vues</span>

                    {/* Likes */}
                    <button
                        onClick={() => !isAuthor && onLike?.(article.id)}
                        disabled={isAuthor}
                        className={`
                            flex items-center gap-1
                            ${isAuthor
                                ? 'cursor-not-allowed opacity-50'
                                : 'hover:text-red-500 cursor-pointer'
                            }
                        `}
                    >
                        ❤️ {article.likes_count} likes
                    </button>

                    {/* Commentaires */}
                    <span>💬 {article.comments?.length ?? 0} commentaires</span>

                </div>

                {/* Bouton lire */}
                <button
                    onClick={() => navigate(`/articles/${article.id}`)}
                    className="text-blue-600 hover:underline text-sm font-medium"
                >
                    Lire →
                </button>
            </div>

        </div>
    );
};

export default ArticleCard;