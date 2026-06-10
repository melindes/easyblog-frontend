
import Navbar       from '../components/Navbar';
import ArticleCard  from '../components/ArticleCard';
import useArticles  from '../hooks/useArticles';

const Home = () => {
    const { articles, loading, error, sort, setSort, likeArticle } = useArticles();

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <div className="max-w-5xl mx-auto p-6">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-2xl font-bold">Articles</h2>
                        <p className="text-gray-500 text-sm">
                            {articles.length} article(s) disponible(s)
                        </p>
                    </div>

                    {/* Filtres */}
                    <div className="flex gap-2">
                        {[
                            { value: 'created_at', label: '🕒 Récents' },
                            { value: 'likes',      label: '❤️ Likes' },
                            { value: 'count_view', label: '👁️ Vues' },
                        ].map(f => (
                            <button
                                key={f.value}
                                onClick={() => setSort(f.value)}
                                className={`
                                    px-3 py-1 rounded-full text-sm font-medium
                                    transition-colors duration-200
                                    ${sort === f.value
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-white text-gray-600 hover:bg-gray-200'
                                    }
                                `}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Erreur */}
                {error && (
                    <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
                        {error}
                    </div>
                )}

                {/* Liste */}
                {loading ? (
                    <div className="text-center py-10">
                        <p className="text-gray-500">Chargement...</p>
                    </div>
                ) : articles.length === 0 ? (
                    <div className="text-center py-10 bg-white rounded-lg shadow">
                        <p className="text-4xl mb-2">📭</p>
                        <p className="text-gray-500">Aucun article disponible</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {articles.map(article => (
                            <ArticleCard
                                key={article.id}
                                article={article}
                                onLike={likeArticle}
                            />
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
};

export default Home;