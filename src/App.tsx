import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider }  from './context/AuthContext';
import PrivateRoute      from './routes/PrivateRoute';
import PublicRoute       from './routes/PublicRoute';
import Login             from './pages/Login';
import Register          from './pages/Register';
import Home              from './pages/Home';
import ArticleDetail     from './pages/ArticleDetail';
import CreateArticle     from './pages/CreateArticle';
import Dashboard         from './pages/Dashboard';
import ArticleAccess     from './pages/ArticleAccess';
import Admin             from './pages/Admin';
import EditArticle       from './pages/EditArticle';

const App = () => {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>

                    {/* Routes publiques */}
                    <Route path="/login" element={
                        <PublicRoute><Login /></PublicRoute>
                    } />
                    <Route path="/register" element={
                        <PublicRoute><Register /></PublicRoute>
                    } />

                    {/* Routes accessibles à tous */}
                    <Route path="/" element={<Home />} />

                    {/* ⚠️ Routes spécifiques AVANT /articles/:id */}
                    <Route path="/articles/create" element={
                        <PrivateRoute><CreateArticle /></PrivateRoute>
                    } />
                    <Route path="/articles/:id/edit" element={
                        <PrivateRoute><EditArticle /></PrivateRoute>
                    } />
                    <Route path="/articles/:id/access" element={
                        <PrivateRoute><ArticleAccess /></PrivateRoute>
                    } />

                    {/* Route dynamique — toujours en dernier */}
                    <Route path="/articles/:id" element={<ArticleDetail />} />

                    {/* Routes protégées */}
                    <Route path="/dashboard" element={
                        <PrivateRoute><Dashboard /></PrivateRoute>
                    } />
                    <Route path="/admin" element={
                        <PrivateRoute><Admin /></PrivateRoute>
                    } />

                    {/* 404 */}
                    <Route path="*" element={
                        <div className="flex items-center justify-center h-screen">
                            <div className="text-center">
                                <h1 className="text-6xl font-bold text-gray-400">404</h1>
                                <p className="text-gray-500 mt-2">Page introuvable</p>
                                <a href="/"
                                    className="text-blue-600 hover:underline mt-4 block">
                                    Retour à l'accueil
                                </a>
                            </div>
                        </div>
                    } />

                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
};

export default App;