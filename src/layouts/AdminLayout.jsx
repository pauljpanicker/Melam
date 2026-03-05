import { useEffect, useState } from 'react';
import { Outlet, Navigate, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

export default function AdminLayout() {
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setLoading(false);
        });

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/admin/login');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#111111]">
                <div className="w-8 h-8 border-t-2 border-[#C6A343] rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!session) {
        return <Navigate to="/admin/login" replace />;
    }

    return (
        <div className="min-h-screen bg-[#111111] flex flex-col font-sans selection:bg-[#C6A343] selection:text-black">
            <header className="bg-[#1A1A1A] border-b border-[#333333] sticky top-0 z-40">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <Link to="/" className="flex items-center">
                            <img
                                src="/logo.png"
                                alt="Melo Logo"
                                className="h-10 w-auto brightness-110"
                            />
                        </Link>
                        <div className="h-4 w-[1px] bg-[#333333]"></div>
                        <span className="text-xs uppercase tracking-[0.1em] text-[#9A9A9A]">Management</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <button
                            onClick={handleLogout}
                            className="text-xs uppercase tracking-[0.1em] text-[#9A9A9A] hover:text-[#C6A343] transition-colors duration-300"
                        >
                            Log Out
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-grow container mx-auto px-6 py-12">
                <Outlet />
            </main>
        </div>
    );
}
