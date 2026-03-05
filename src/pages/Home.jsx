import { Link } from 'react-router-dom';
import { ChevronRight, Instagram, Facebook, Twitter } from 'lucide-react';

const services = [
    {
        name: 'Band Troop',
        image: 'public/assets/img/Band Troop.jpg'
    },
    {
        name: 'Chenda Melam',
        image: 'public/assets/img/Chenda mellam.avif', // Percussion mood

    },
    {
        name: 'Sound System',
        image: 'public/assets/img/Sound system.jpg', // Audio mood

    },
    {
        name: 'DJ',
        image: 'public/assets/img/DJ.avif', // DJ mood

    },
];

export default function Home() {
    return (
        <div className="relative min-h-screen bg-[#0A0A0A] selection:bg-purple-500/30 selection:text-white pt-24 pb-12">

            {/* CENTRAL ORNATE ART (The Elephant) */}
            <div className="flex justify-center mb-12 relative">
                <div className="absolute inset-0 bg-radial from-purple-500/5 to-transparent blur-3xl -z-10 h-[500px]"></div>
                <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-yE0G0F0H0F0H0F0H0F0H0F0H0F0H.png"
                    alt="Nettipattam Art"
                    className="w-[80vw] max-w-[600px] opacity-20 pointer-events-none invert grayscale"
                    style={{ maskImage: 'radial-gradient(circle, black 50%, transparent 100%)' }}
                />
            </div>

            {/* HERO CONTENT - CENTERED */}
            <div className="container mx-auto px-6 text-center mb-24 relative z-10">
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-normal text-[#EAEAEA] mb-8 leading-tight">
                    One Platform  <br />
                    Infinite Celebrations
                </h1>

                <p className="font-sans text-[#9A9A9A] text-lg max-w-xl mx-auto mb-10 leading-relaxed font-light">
                    Book Band Troops, Chenda Melam, <br className="hidden sm:block" />
                    Sound Systems & More
                </p>

                <Link
                    to="/book"
                    className="btn-premium inline-flex mx-auto"
                >
                    Book Your Event <ChevronRight className="w-5 h-5" />
                </Link>
            </div>

            {/* SERVICES SECTION */}
            <div className="container mx-auto px-6 mb-32" id="services">
                <div className="flex items-center justify-center gap-4 mb-16">
                    <div className="w-8 h-[1px] bg-[#333]"></div>
                    <h2 className="font-serif italic text-3xl text-[#EAEAEA]">Our Services</h2>
                    <div className="w-8 h-[1px] bg-[#333]"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                    {services.map((service, index) => (
                        <div key={index} className="service-card group cursor-pointer">
                            <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden mb-6">
                                <img
                                    src={service.image}
                                    alt={service.name}
                                    className="w-full h-full object-cover filter grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-70 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A] via-transparent to-transparent"></div>
                                <div className="absolute bottom-4 left-0 w-full text-center">
                                    <span className="text-4xl opacity-50">{service.icon}</span>
                                </div>
                            </div>
                            <h3 className="text-[#EAEAEA] font-sans text-sm tracking-wide group-hover:text-purple-400 transition-colors">
                                {service.name}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>

            {/* FOOTER AREA */}
            <footer className="container mx-auto px-6 py-12 border-t border-white/5">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#121212] flex items-center justify-center hover:bg-[#181818] cursor-pointer transition-colors group">
                            <Instagram className="w-4 h-4 text-[#666] group-hover:text-white" />
                        </div>
                        <div className="w-10 h-10 rounded-full bg-[#121212] flex items-center justify-center hover:bg-[#181818] cursor-pointer transition-colors group">
                            <Facebook className="w-4 h-4 text-[#666] group-hover:text-white" />
                        </div>
                        <div className="w-10 h-10 rounded-full bg-[#121212] flex items-center justify-center hover:bg-[#181818] cursor-pointer transition-colors group">
                            <Twitter className="w-4 h-4 text-[#666] group-hover:text-white" />
                        </div>
                    </div>

                    <div className="flex gap-8 text-[11px] uppercase tracking-widest text-[#444]">
                        <span className="hover:text-[#666] cursor-pointer">Terms of Service</span>
                        <span className="hover:text-[#666] cursor-pointer">Privacy Policy</span>
                    </div>

                    <p className="text-[11px] text-[#444] tracking-widest uppercase">
                        Made with <span className="text-purple-500/50">💜</span> by Melam
                    </p>
                </div>
            </footer>
        </div>
    );
}
