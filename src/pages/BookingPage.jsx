import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BookingPage() {
    const [categories, setCategories] = useState([]);
    const [troops, setTroops] = useState([]);

    const [formData, setFormData] = useState({
        user_name: '',
        phone: '',
        event_date: '',
        location: '',
        category_id: '',
        troop_id: '',
        notes: ''
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchCategories() {
            const { data, error } = await supabase.from('categories').select('*').order('name');
            if (data) setCategories(data);
        }
        fetchCategories();
    }, []);

    useEffect(() => {
        async function fetchTroops() {
            if (!formData.category_id) {
                setTroops([]);
                return;
            }
            const { data, error } = await supabase
                .from('troops')
                .select('*')
                .eq('category_id', formData.category_id)
                .order('name');
            if (data) setTroops(data);
        }
        fetchTroops();
    }, [formData.category_id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
            ...(name === 'category_id' ? { troop_id: '' } : {})
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { data, error } = await supabase
            .from('bookings')
            .insert([
                {
                    user_name: formData.user_name,
                    phone: formData.phone,
                    event_date: formData.event_date,
                    location: formData.location,
                    category_id: formData.category_id,
                    troop_id: formData.troop_id || null,
                    notes: formData.notes
                }
            ]);

        setLoading(false);

        if (error) {
            setError(error.message);
        } else {
            setSuccess(true);
        }
    };

    if (success) {
        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0A0A0A]/60 backdrop-blur-xl animate-in fade-in duration-500">
                <div className="bg-white rounded-[16px] w-full max-w-md p-10 text-center shadow-2xl overflow-hidden relative">
                    <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-8">
                        <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4 font-sans">Booking Successful</h2>
                    <p className="text-[#656565] mb-8 font-sans leading-relaxed">
                        Your request has been registered. We will contact you shortly to confirm the details.
                    </p>
                    <button
                        onClick={() => {
                            setSuccess(false);
                            setFormData({ user_name: '', phone: '', event_date: '', location: '', category_id: '', troop_id: '', notes: '' });
                        }}
                        className="w-full bg-linear-to-r from-[#8E2DE2] to-[#4A00E0] text-white py-4 rounded-full font-semibold shadow-[0_4px_15px_rgba(142,45,226,0.3)] hover:shadow-[0_6px_20px_rgba(142,45,226,0.4)] transition-all"
                    >
                        Register Another
                    </button>
                    <Link to="/" className="block mt-6 text-sm text-[#888] hover:text-[#4A00E0] transition-colors font-medium">Return Home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/40 backdrop-blur-md p-4 md:p-6 overflow-y-auto selection:bg-purple-100 selection:text-purple-900">
            {/* Modal Container */}
            <div className="bg-white rounded-[16px] w-full max-w-[540px] shadow-2xl relative animate-in zoom-in-95 fade-in duration-500 my-auto">
                {/* Close Button */}
                <Link
                    to="/"
                    className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors group z-10"
                >
                    <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
                </Link>

                <div className="p-8 md:p-12">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <h1 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] mb-3 font-sans">Service Registry</h1>
                        <p className="text-sm text-[#656565] max-w-[280px] mx-auto leading-relaxed">
                            Provide your event details to begin the registration process.
                        </p>
                    </div>

                    {error && (
                        <div className="mb-8 p-4 bg-red-50 rounded-xl border border-red-100 text-red-600 text-sm font-medium">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-[#1A1A1A] ml-1 uppercase tracking-wider">Full Name</label>
                                <input
                                    required
                                    type="text"
                                    name="user_name"
                                    value={formData.user_name}
                                    onChange={handleChange}
                                    className="w-full bg-[#f3f3f3] text-[#1A1A1A] px-5 py-4 rounded-[12px] text-sm focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all placeholder:text-white"
                                    placeholder="Patron Name"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-[#1A1A1A] ml-1 uppercase tracking-wider">Phone Number</label>
                                <input
                                    required
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full bg-[#f3f3f3] text-[#1A1A1A] px-5 py-4 rounded-[12px] text-sm focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all placeholder:text-white"
                                    placeholder="+91 00000 00000"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-[#1A1A1A] ml-1 uppercase tracking-wider">Event Date</label>
                                <input
                                    required
                                    type="date"
                                    name="event_date"
                                    value={formData.event_date}
                                    onChange={handleChange}
                                    className="w-full bg-[#f3f3f3] text-[#1A1A1A] px-5 py-4 rounded-[12px] text-sm focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all font-sans"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-[#1A1A1A] ml-1 uppercase tracking-wider">Location</label>
                                <input
                                    required
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full bg-[#f3f3f3] text-[#1A1A1A] px-5 py-4 rounded-[12px] text-sm focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all placeholder:text-white"
                                    placeholder="City / Venue"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-[#1A1A1A] ml-1 uppercase tracking-wider">Category</label>
                                <div className="relative">
                                    <select
                                        required
                                        name="category_id"
                                        value={formData.category_id}
                                        onChange={handleChange}
                                        className="w-full bg-[#f3f3f3] text-[#1A1A1A] px-5 py-4 rounded-[12px] text-sm focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all appearance-none cursor-pointer"
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map(c => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▼</div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-[#1A1A1A] ml-1 uppercase tracking-wider">Preferred Troop</label>
                                <div className="relative">
                                    <select
                                        name="troop_id"
                                        value={formData.troop_id}
                                        onChange={handleChange}
                                        disabled={!formData.category_id || troops.length === 0}
                                        className="w-full bg-[#f3f3f3] text-[#1A1A1A] px-5 py-4 rounded-[12px] text-sm focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all appearance-none cursor-pointer disabled:opacity-50"
                                    >
                                        <option value="">Open Selection</option>
                                        {troops.map(t => (
                                            <option key={t.id} value={t.id}>{t.name}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▼</div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-[#1A1A1A] ml-1 uppercase tracking-wider">Special Notes</label>
                            <textarea
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                rows={3}
                                className="w-full bg-[#f3f3f3] text-[#1A1A1A] px-5 py-4 rounded-[12px] text-sm focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-all resize-none placeholder:text-white"
                                placeholder="Any specific requirements..."
                            ></textarea>
                        </div>

                        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="text-sm font-medium text-[#656565]">
                                Already a member? <Link to="/admin/login" className="text-[#8E2DE2] hover:underline">Sign In</Link>
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full md:w-auto bg-linear-to-r from-[#8E2DE2] to-[#4A00E0] text-white px-10 py-4 rounded-full font-bold shadow-[0_4px_15px_rgba(142,45,226,0.25)] hover:shadow-[0_6px_25px_rgba(142,45,226,0.35)] hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-50 disabled:translate-y-0"
                            >
                                {loading ? 'Processing...' : 'Submit'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
