import { Outlet, Link } from 'react-router-dom';

export default function MainLayout() {
    return (
        <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[#EAEAEA]">
            <header className="fixed top-0 left-0 w-full z-50 bg-[#0A0A0A]/60 backdrop-blur-2xl border-b border-white/5">
                <div className="container mx-auto px-8 py-4 flex justify-between items-center">
                    {/* Logo Section - Enlarge */}
                    <Link to="/" className="flex items-center group">
                        <img
                            src="/logo.png"
                            alt="Melam Logo"
                            className="h-20 md:h-24 w-auto brightness-110 contrast-125 transition-transform duration-500 group-hover:scale-105"
                        />
                    </Link>

                    {/* Navigation - Centered Alignment */}
                    <nav className="hidden md:flex items-center gap-12 flex-1 justify-center">
                        <Link to="/" className="nav-link uppercase tracking-[0.25em] text-[11px] font-medium transition-all hover:tracking-[0.4em]">Home</Link>
                        <Link to="/about" className="nav-link uppercase tracking-[0.25em] text-[11px] font-medium transition-all hover:tracking-[0.4em]">About</Link>
                        <Link to="/contact" className="nav-link uppercase tracking-[0.25em] text-[11px] font-medium transition-all hover:tracking-[0.4em]">Contact</Link>
                    </nav>

                    {/* Action Section */}
                    <div className="flex-shrink-0">
                        <Link
                            to="/admin/login"
                            className="bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-3 rounded-full text-[10px] uppercase tracking-[0.3em] font-semibold transition-all duration-300 hover:border-[#C6A343]/50"
                        >
                            Admin Login
                        </Link>
                    </div>
                </div>
            </header>

            <main className="flex-grow pt-8">
                <Outlet />
            </main>
        </div>
    );
}
