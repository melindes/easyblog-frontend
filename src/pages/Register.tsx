import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Input  from '../components/ui/Input';
import Button from '../components/ui/Button';
import Alert  from '../components/ui/Alert';

const Register = () => {
    const { register, loading } = useAuth();
    const navigate              = useNavigate();
    const [name,     setName]     = useState('');
    const [email,    setEmail]    = useState('');
    const [password, setPassword] = useState('');
    const [error,    setError]    = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            await register(name, email, password);
            navigate('/');
        } catch {
            setError('Erreur lors de l\'inscription');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">

                <div className="text-center mb-6">
                    <span className="text-4xl">📝</span>
                    <h1 className="text-2xl font-bold mt-2">Easy Blog</h1>
                    <p className="text-gray-500 text-sm">Créez votre compte</p>
                </div>

                {error && (
                    <div className="mb-4">
                        <Alert message={error} type="error" />
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Nom"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Célestin"
                        required
                    />
                    <Input
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="celestin@gmail.com"
                        required
                    />
                    <Input
                        label="Mot de passe"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••"
                        required
                    />
                    <Button type="submit" fullWidth disabled={loading}>
                        {loading ? 'Inscription...' : "S'inscrire"}
                    </Button>
                </form>

                <p className="text-center mt-4 text-sm text-gray-500">
                    Déjà un compte ?{' '}
                    <Link to="/login" className="text-blue-600 hover:underline font-medium">
                        Se connecter
                    </Link>
                </p>

            </div>
        </div>
    );
};

export default Register;