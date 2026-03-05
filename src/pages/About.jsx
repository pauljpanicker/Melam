import { ShieldCheck, FileText, Sparkles, ChevronRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
    return (
        <div className="relative min-h-screen bg-[#0A0A0A] selection:bg-purple-500/30 selection:text-white pt-24 pb-20 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-purple-500/5 blur-3xl rounded-full -z-10 animate-pulse"></div>
            <div className="absolute bottom-[20%] left-[-10%] w-1/2 h-1/2 bg-[#C6A343]/5 blur-3xl rounded-full -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Hero Section */}
                <div className="max-w-4xl mx-auto text-center mb-28">
                    <div className="inline-block mb-6">
                        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#C6A343]">
                            <div className="w-8 h-[1px] bg-[#C6A343]/30"></div>
                            Our Story
                            <div className="w-8 h-[1px] bg-[#C6A343]/30"></div>
                        </div>
                    </div>
                    <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-normal text-[#EAEAEA] mb-10 leading-[1.1]">
                        Simplifying the <br />
                        <span className="italic font-light">Art of Celebration</span>
                    </h1>
                    <p className="font-sans text-[#9A9A9A] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
                        Melam connects you with trusted event service providers in one simple, elegant place.
                    </p>
                </div>

                {/* Main Content Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
                    <div className="order-2 lg:order-1 space-y-10">
                        <div>
                            <h2 className="font-serif text-4xl text-[#EAEAEA] mb-8 leading-tight">Trusted by Hosts, <br />Powered by Tradition.</h2>
                            <p className="text-[#9A9A9A] leading-relaxed mb-8 font-light text-lg">
                                Whether you are planning a <span className="text-white border-b border-white/20">temple festival</span>, <span className="text-white border-b border-white/20">wedding</span>, <span className="text-white border-b border-white/20">cultural event</span>, or <span className="text-white border-b border-white/20">celebration</span> — we help you find the right service quickly and securely.
                            </p>
                            <p className="text-[#9A9A9A] leading-relaxed font-light text-lg">
                                We believe that booking traditional services should be as seamless as the performances themselves. No more endless phone calls or manual coordination.
                            </p>
                        </div>

                        <div className="pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-10">
                            <div className="flex items-start gap-4 group">
                                <div className="mt-1.5 w-2.5 h-2.5 rounded-full bg-[#C6A343]/80 group-hover:scale-125 transition-transform"></div>
                                <div>
                                    <div className="text-[#EAEAEA] font-serif text-2xl mb-2">Secure Booking</div>
                                    <div className="text-[11px] uppercase tracking-[0.2em] text-[#888] font-medium">Encrypted Digital Signing & Payments</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-4 group">
                                <div className="mt-1.5 w-2.5 h-2.5 rounded-full bg-[#C6A343]/80 group-hover:scale-125 transition-transform"></div>
                                <div>
                                    <div className="text-[#EAEAEA] font-serif text-2xl mb-2">Seamless Entry</div>
                                    <div className="text-[11px] uppercase tracking-[0.2em] text-[#888] font-medium">Fully Paperless Digital Workflow</div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3 pt-6">
                            {['Trusted Providers', 'Digital Contracts', 'Secure Signing', '24/7 Support'].map((point) => (
                                <div key={point} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/5 bg-white/[0.03] text-[11px] uppercase tracking-widest text-[#EAEAEA]">
                                    <ShieldCheck className="w-3 h-3 text-[#C6A343]" />
                                    {point}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="order-1 lg:order-2">
                        <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/5 shadow-[0_0_80px_rgba(0,0,0,0.8)]">
                            <img
                                src="/cultural_festival.png"
                                alt="Cultural performance - Melam"
                                className="w-full h-full object-cover filter grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A] via-[#0A0A0A]/10 to-transparent"></div>

                            {/* Floating Message */}
                            <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/60 backdrop-blur-2xl border border-white/10 rounded-xl">
                                <Sparkles className="w-5 h-5 text-[#C6A343] mb-3" />
                                <p className="text-sm italic font-serif text-[#EAEAEA] leading-relaxed">"Our mission is to preserve cultural artistry through the efficiency of a modern digital ecosystem."</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Digital / Secure Sections */}
                <div className="mb-40">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-4xl text-[#EAEAEA] mb-6">The Paperless Future</h2>
                        <div className="w-16 h-[1px] bg-[#C6A343] mx-auto opacity-50"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: 'Quick Discovery', icon: Search, desc: 'Curated list of trusted service providers. Find the perfect match for your specific requirements instantly.' },
                            { title: 'Digital Contracts', icon: FileText, desc: 'Service providers can create their contracts digitally through our system. Complete transparency on terms.' },
                            { title: 'Secure Signing', icon: ShieldCheck, desc: 'Users review details and sign digitally — making the entire process smooth, secure, and paperless.' }
                        ].map((feature, i) => (
                            <div key={i} className="bg-[#121212] p-10 rounded-2xl border border-white/5 hover:border-[#C6A343]/30 transition-all duration-500 group hover:-translate-y-2">
                                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-[#C6A343]/10 group-hover:scale-110 transition-all">
                                    <feature.icon className="w-7 h-7 text-[#C6A343]" />
                                </div>
                                <h3 className="font-serif text-2xl text-[#EAEAEA] mb-4">{feature.title}</h3>
                                <p className="text-[#9A9A9A] font-light leading-relaxed">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="relative py-24 px-10 rounded-3xl overflow-hidden text-center border border-white/5">
                    <div className="absolute inset-0 bg-linear-to-br from-white/[0.02] to-transparent -z-10"></div>

                    <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#EAEAEA] mb-8">
                        No confusion. No paperwork. <br />
                        <span className="italic font-light">Just simple and reliable booking.</span>
                    </h2>

                    <div className="mt-12">
                        <Link to="/book" className="btn-premium inline-flex mx-auto group">
                            Book Your First Event
                            <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Footer Copy (Simple) */}
            <div className="container mx-auto px-6 pt-20 text-center">
                <p className="text-[10px] uppercase tracking-[0.4em] text-[#444]">© 2026 Melam — Elevated Event Orchestration</p>
            </div>
        </div>
    );
}
