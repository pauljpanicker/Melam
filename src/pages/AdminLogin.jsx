import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            setLoading(false);
        } else {
            navigate('/admin/dashboard');
        }
    };

    return (
        <div className="min-h-screen bg-[#111111] flex flex-col justify-center py-12 px-6 selection:bg-[#C6A343] selection:text-black">
            <div className="sm:mx-auto sm:w-full sm:max-w-md mb-12 text-center">
                <Link to="/" className="inline-block mb-8">
                    <img
                        src="/logo.png"
                        alt="Melo Logo"
                        className="h-24 w-auto brightness-110"
                    />
                </Link>
                <h2 className="font-serif text-2xl font-light tracking-wide text-[#EAEAEA]">
                    Admin Portal
                </h2>
                <div className="w-12 h-[1px] bg-[#C6A343] mx-auto opacity-70 my-4"></div>
                <p className="font-sans text-xs uppercase tracking-[0.15em] text-[#9A9A9A]">
                    Authorized Personnel Only
                </p>
            </div>

            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-[#1A1A1A] py-10 px-8 border border-[#C6A343]/30 rounded-[12px] shadow-2xl">
                    {error && (
                        <div className="mb-8 p-4 bg-red-900/20 border border-red-800 text-red-200 rounded-lg text-sm font-light">
                            {error}
                        </div>
                    )}

                    <form className="space-y-8" onSubmit={handleLogin}>
                        <div>
                            <label className="block text-xs uppercase tracking-[0.15em] text-[#9A9A9A] mb-3">
                                Email Address
                            </label>
                            <input
                                required
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                className="w-full bg-[#111111] border border-[#333333] text-[#EAEAEA] px-4 py-3 placeholder-[#444] rounded-none focus:border-[#C6A343] focus:ring-0 focus:outline-none transition-colors duration-300 font-light"
                                placeholder="admin@melam.com"
                            />
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-[0.15em] text-[#9A9A9A] mb-3">
                                Password
                            </label>
                            <input
                                required
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                className="w-full bg-[#111111] border border-[#333333] text-[#EAEAEA] px-4 py-3 placeholder-[#444] rounded-none focus:border-[#C6A343] focus:ring-0 focus:outline-none transition-colors duration-300 font-light"
                                placeholder="••••••••"
                            />
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#111111] border border-[#C6A343] text-[#EAEAEA] font-sans text-sm tracking-[0.15em] uppercase px-8 py-4 transition-all duration-300 hover:bg-[#C6A343] hover:text-[#111111] disabled:opacity-50"
                            >
                                {loading ? 'Authenticating...' : 'Sign In'}
                            </button>
                        </div>
                    </form>

                    <div className="mt-10 text-center">
                        <Link to="/" className="text-[10px] uppercase tracking-[0.2em] text-[#444] hover:text-[#C6A343] transition-colors duration-300">
                            Return to Homepage
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
