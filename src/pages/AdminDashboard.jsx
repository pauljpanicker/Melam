import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Search, Upload, FileText, ChevronDown } from 'lucide-react';

export default function AdminDashboard() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    // Filters
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [dateFilter, setDateFilter] = useState('');

    // Editing states tracking
    const [updatingId, setUpdatingId] = useState(null);

    useEffect(() => {
        fetchBookings();
    }, []);

    async function fetchBookings() {
        setLoading(true);
        const { data, error } = await supabase
            .from('bookings')
            .select(`
                *,
                categories (name),
                troops (name)
            `)
            .order('created_at', { ascending: false });

        if (data) setBookings(data);
        setLoading(false);
    }

    const handleStatusChange = async (id, newStatus) => {
        setUpdatingId(id);
        const { error } = await supabase
            .from('bookings')
            .update({ status: newStatus })
            .eq('id', id);

        if (!error) {
            setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
        }
        setUpdatingId(null);
    };

    const handleNotesChange = async (id, notes) => {
        setUpdatingId(id);
        const { error } = await supabase
            .from('bookings')
            .update({ admin_notes: notes })
            .eq('id', id);

        if (!error) {
            setBookings(prev => prev.map(b => b.id === id ? { ...b, admin_notes: notes } : b));
        }
        setUpdatingId(null);
    };

    const handleFileUpload = async (e, bookingId) => {
        const file = e.target.files[0];
        if (!file) return;

        setUpdatingId(bookingId);
        const fileExt = file.name.split('.').pop();
        const fileName = `${bookingId}-${Math.random()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('contracts')
            .upload(filePath, file);

        if (!uploadError) {
            const { error: updateError } = await supabase
                .from('bookings')
                .update({ contract_url: filePath })
                .eq('id', bookingId);

            if (!updateError) {
                setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, contract_url: filePath } : b));
            }
        } else {
            console.error(uploadError);
            alert('Error uploading file: ' + uploadError.message);
        }
        setUpdatingId(null);
    };

    const downloadContract = async (filePath) => {
        const { data, error } = await supabase.storage
            .from('contracts')
            .download(filePath);

        if (data) {
            const url = URL.createObjectURL(data);
            const a = document.createElement('a');
            a.href = url;
            a.download = filePath.split('-').pop() || 'contract';
            a.click();
        } else {
            alert('Error downloading file');
        }
    };

    const filteredBookings = bookings.filter(b => {
        const matchesSearch = b.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            b.phone.includes(searchTerm);
        const matchesStatus = statusFilter ? b.status === statusFilter : true;
        const matchesDate = dateFilter ? b.event_date === dateFilter : true;
        return matchesSearch && matchesStatus && matchesDate;
    });

    const stats = {
        total: bookings.length,
        processing: bookings.filter(b => b.status === 'Processing').length,
        confirmed: bookings.filter(b => b.status === 'Confirmed').length,
        completed: bookings.filter(b => b.status === 'Completed').length,
    };

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Processing': return 'text-[#b89255] border-[#b89255]/30';
            case 'Contacted Troop': return 'text-[#5C7B99] border-[#5C7B99]/30';
            case 'Confirmed': return 'text-[#4A6E55] border-[#4A6E55]/30';
            case 'Rejected': return 'text-[#995A5A] border-[#995A5A]/30';
            case 'Completed': return 'text-[#C6A343] border-[#C6A343]/30';
            default: return 'text-[#9A9A9A] border-[#333333]';
        }
    };

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Requests', value: stats.total },
                    { label: 'In Process', value: stats.processing },
                    { label: 'Confirmed', value: stats.confirmed },
                    { label: 'Artisan Completed', value: stats.completed },
                ].map((stat, i) => (
                    <div key={i} className="bg-[#1A1A1A] border border-[#333333] p-8 rounded-none shadow-sm transition-all duration-500 hover:border-[#C6A343]/30">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A9A9A] mb-4">{stat.label}</p>
                        <p className="font-serif text-4xl font-light text-[#EAEAEA]">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Filter Suite */}
            <div className="bg-[#1A1A1A] border border-[#333333] p-6 flex flex-col lg:flex-row gap-6 items-center justify-between">
                <div className="relative w-full lg:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#444] w-4 h-4" strokeWidth={1.5} />
                    <input
                        type="text"
                        placeholder="Search by name or phone..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-[#111111] border border-[#333333] text-[#EAEAEA] placeholder-[#444] text-xs uppercase tracking-[0.1em] focus:border-[#C6A343] focus:ring-0 outline-none transition-colors duration-300"
                    />
                </div>
                <div className="flex gap-4 w-full lg:w-auto">
                    <div className="relative flex-grow lg:flex-grow-0">
                        <select
                            value={statusFilter}
                            onChange={e => setStatusFilter(e.target.value)}
                            className="appearance-none w-full lg:w-48 bg-[#111111] border border-[#333333] text-[#EAEAEA] px-5 py-3 text-[10px] uppercase tracking-[0.1em] focus:border-[#C6A343] outline-none"
                        >
                            <option value="">All Statuses</option>
                            <option value="Processing">Processing</option>
                            <option value="Contacted Troop">Contacted Troop</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#444] w-3 h-3 pointer-events-none" />
                    </div>
                    <input
                        type="date"
                        value={dateFilter}
                        onChange={e => setDateFilter(e.target.value)}
                        className="bg-[#111111] border border-[#333333] text-[#EAEAEA] px-5 py-3 text-[10px] uppercase tracking-[0.1em] focus:border-[#C6A343] outline-none transition-colors duration-300"
                    />
                </div>
            </div>

            {/* Main Registry Table */}
            <div className="bg-[#1A1A1A] border border-[#333333] overflow-hidden">
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="p-24 text-center">
                            <div className="inline-block w-8 h-8 border-t-2 border-[#C6A343] rounded-full animate-spin"></div>
                            <p className="mt-8 text-[10px] uppercase tracking-[0.2em] text-[#444]">Retrieving Archive</p>
                        </div>
                    ) : (
                        <table className="min-w-full divide-y divide-[#333333]">
                            <thead>
                                <tr className="bg-[#111111]">
                                    <th className="px-8 py-5 text-left text-[10px] font-light uppercase tracking-[0.2em] text-[#9A9A9A]">Patron</th>
                                    <th className="px-8 py-5 text-left text-[10px] font-light uppercase tracking-[0.2em] text-[#9A9A9A]">Occasion</th>
                                    <th className="px-8 py-5 text-left text-[10px] font-light uppercase tracking-[0.2em] text-[#9A9A9A]">Craft</th>
                                    <th className="px-8 py-5 text-left text-[10px] font-light uppercase tracking-[0.2em] text-[#9A9A9A]">Status</th>
                                    <th className="px-8 py-5 text-left text-[10px] font-light uppercase tracking-[0.2em] text-[#9A9A9A]">Artifacts</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#333333]">
                                {filteredBookings.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="px-8 py-24 text-center">
                                            <p className="text-[10px] uppercase tracking-[0.2em] text-[#444]">No records found within filters</p>
                                        </td>
                                    </tr>
                                ) : filteredBookings.map((booking) => (
                                    <tr key={booking.id} className={`transition-colors duration-300 hover:bg-white/[0.02] ${updatingId === booking.id ? 'opacity-40 animate-pulse' : ''}`}>
                                        <td className="px-8 py-8 align-top">
                                            <div className="font-serif text-lg text-[#EAEAEA] mb-1">{booking.user_name}</div>
                                            <div className="text-[10px] text-[#9A9A9A] tracking-wider">{booking.phone}</div>
                                        </td>
                                        <td className="px-8 py-8 align-top">
                                            <div className="text-xs text-[#EAEAEA] mb-1">{new Date(booking.event_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                                            <div className="text-[10px] text-[#444] uppercase tracking-wider">{booking.location}</div>
                                        </td>
                                        <td className="px-8 py-8 align-top">
                                            <div className="text-xs text-[#C6A343] mb-1">{booking.categories?.name}</div>
                                            <div className="text-[10px] text-[#9A9A9A] tracking-wide">{booking.troops?.name || 'Open Selection'}</div>
                                        </td>
                                        <td className="px-8 py-8 align-top">
                                            <select
                                                value={booking.status}
                                                onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                                                className={`bg-[#111111] border p-2 text-[10px] uppercase tracking-wider outline-none transition-all duration-300 cursor-pointer ${getStatusStyles(booking.status)}`}
                                            >
                                                <option value="Processing">Processing</option>
                                                <option value="Contacted Troop">Contacted</option>
                                                <option value="Confirmed">Confirmed</option>
                                                <option value="Completed">Completed</option>
                                                <option value="Rejected">Rejected</option>
                                            </select>
                                        </td>
                                        <td className="px-8 py-8 align-top">
                                            <div className="flex flex-col gap-4">
                                                {booking.contract_url ? (
                                                    <button
                                                        onClick={() => downloadContract(booking.contract_url)}
                                                        className="inline-flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#C6A343] hover:text-white transition-colors"
                                                    >
                                                        <FileText className="w-3 h-3" /> Agreement
                                                    </button>
                                                ) : (
                                                    <label className="cursor-pointer inline-flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#444] hover:text-[#C6A343] transition-colors">
                                                        <Upload className="w-3 h-3" /> Upload PDF
                                                        <input
                                                            type="file"
                                                            className="hidden"
                                                            onChange={(e) => handleFileUpload(e, booking.id)}
                                                        />
                                                    </label>
                                                )}

                                                <div className="relative">
                                                    <textarea
                                                        defaultValue={booking.admin_notes || ''}
                                                        onBlur={(e) => {
                                                            if (e.target.value !== booking.admin_notes) {
                                                                handleNotesChange(booking.id, e.target.value);
                                                            }
                                                        }}
                                                        placeholder="Internal Notes..."
                                                        className="w-full bg-[#111111]/50 border border-[#333333] p-2 text-[10px] text-[#9A9A9A] focus:border-[#C6A343] outline-none transition-all duration-300 resize-none"
                                                        rows={1}
                                                    />
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}
