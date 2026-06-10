import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import Button from './ui/Button';
import Alert  from './ui/Alert';

const Navbar = () => {
    const { user, logout, switchMode } = useAuth();
    const navigate                     = useNavigate();
    const [message, setMessage]        = useState('');
    const [error,   setError]          = useState('');

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const handleSwitchMode = async () => {
        setMessage('');
        setError('');
        try {
            await switchMode();
            setMessage(
                user?.mode === 'reader'
                    ? 'Mode auteur activé ✅'
                    : 'Mode lecteur activé ✅'
            );
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <>
            <nav className="bg-white shadow-md px-6 py-4">
                <div className="max-w-5xl mx-auto flex justify-between items-center">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <span className="text-2xl">📝</span>
                        <h1 className="text-xl font-bold text-blue-600">Easy Blog</h1>
                    </Link>

                    {/* Navigation */}
                    <div className="flex items-center gap-4">
                        {user ? (
                            <>
                                {/* Info user */}
                                <div className="text-sm text-gray-600">
                                    👋 <strong>{user.name}</strong>
                                    {' · '}
                                    <span className={`
                                        px-2 py-1 rounded-full text-xs font-medium
                                        ${user.mode === 'author'
                                            ? 'bg-blue-100 text-blue-800'
                                            : 'bg-gray-100 text-gray-800'
                                        }
                                    `}>
                                        {user.mode === 'author' ? '✍️ Auteur' : '👁️ Lecteur'}
                                    </span>
                                </div>

                                {/* Switch mode */}
                                {user.role !== 'admin' && (
                                    <Button
                                        variant="secondary"
                                        onClick={handleSwitchMode}
                                    >
                                        {user.mode === 'author'
                                            ? 'Passer lecteur'
                                            : 'Passer auteur'
                                        }
                                    </Button>
                                )}

                                {/* Lien Admin — visible seulement pour admin */}
                                      {user?.role === 'admin' && (
                                     <Button
                                         variant="secondary"
                                          onClick={() => navigate('/admin')}
                                         >
                                            👑 Admin
                                    </Button>
                                  )}

                                {/* Créer article */}
                                {user.mode === 'author' && (
                                    <Button onClick={() => navigate('/articles/create')}>
                                        + Écrire
                                    </Button>
                                )}

                                {/* Dashboard */}
                                <Button
                                    variant="secondary"
                                    onClick={() => navigate('/dashboard')}
                                >
                                    Dashboard
                                </Button>

                                {/* Déconnexion */}
                                <Button variant="danger" onClick={handleLogout}>
                                    Déconnexion
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button
                                    variant="secondary"
                                    onClick={() => navigate('/login')}
                                >
                                    Connexion
                                </Button>
                                <Button onClick={() => navigate('/register')}>
                                    S'inscrire
                                </Button>
                            </>
                        )}
                    </div>

                </div>
            </nav>

            {/* Messages */}
            {message && (
                <div className="max-w-5xl mx-auto mt-2 px-6">
                    <Alert message={message} type="success" />
                </div>
            )}
            {error && (
                <div className="max-w-5xl mx-auto mt-2 px-6">
                    <Alert message={error} type="error" />
                </div>
            )}
        </>
    );
};

export default Navbar;