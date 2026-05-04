import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Building, Clock, CheckCircle, XCircle, ArrowLeft, Info } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const MyRequests = () => {
    const { user } = useContext(AuthContext);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchBookings = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/bookings/student/${user._id}`);
                setBookings(res.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching bookings", error);
                setLoading(false);
            }
        };

        fetchBookings();
    }, [user, navigate]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans">
            <style>{`
                @keyframes slideInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-slide-up {
                    animation: slideInUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
                }
            `}</style>

            {/* Header */}
            <header className="bg-[#0F172A] text-white shadow-2xl sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link to="/home" className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-all group backdrop-blur-xl border border-white/10">
                            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-black tracking-tighter">Application Ledger</h1>
                            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mt-0.5">Live status of your room allocations</p>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
                        <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                        <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Real-time Syncing</span>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">

                <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8 animate-slide-up">
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-black text-gray-900 tracking-tighter">Request Hub</h2>
                        <p className="text-gray-400 font-medium mt-2">Track your active applications across different hostel blocks.</p>
                    </div>
                    <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 max-w-sm">
                        <div className="flex gap-4">
                            <Info className="w-5 h-5 text-amber-500 flex-shrink-0 mt-1" />
                            <p className="text-[10px] text-amber-700 font-bold leading-relaxed uppercase tracking-wider">
                                System Rule: Multiple requests are permitted, but only one final allocation will be granted per academic cycle.
                            </p>
                        </div>
                    </div>
                </div>

                {bookings.length === 0 ? (
                    <div className="bg-white p-20 rounded-[3rem] border border-dashed border-gray-200 text-center shadow-inner animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        <div className="bg-gray-50 w-20 h-20 rounded-[2rem] flex items-center justify-center mx-auto mb-8 border border-gray-100">
                            <Info className="h-10 w-10 text-gray-300" />
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 tracking-tighter mb-4">No Active Records</h3>
                        <p className="text-gray-400 font-bold text-sm uppercase tracking-widest mb-10">Start your journey by selecting a room from the terminal.</p>
                        <Link to="/home" className="inline-flex items-center gap-3 bg-[#0F172A] text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-indigo-600 transition-all shadow-xl active:scale-95">
                            Browse Inventory
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-8">
                        {bookings.map((booking, i) => (
                            <div key={booking._id} className={`group bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-xl shadow-gray-200/40 transition-all duration-500 animate-slide-up hover:border-indigo-500 ${booking.status === 'approved' ? 'ring-4 ring-emerald-500/10' : ''
                                }`} style={{ animationDelay: `${0.1 + (i * 0.1)}s` }}>
                                <div className="flex flex-col lg:flex-row justify-between gap-10">
                                    <div className="flex-grow space-y-8">
                                        <div className="flex items-center gap-4">
                                            <div className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 shadow-sm border ${booking.status === 'approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                    booking.status === 'declined' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                                                        'bg-amber-50 text-amber-600 border-amber-100'
                                                }`}>
                                                {booking.status === 'approved' && <CheckCircle className="h-3 w-3" />}
                                                {booking.status === 'declined' && <XCircle className="h-3 w-3" />}
                                                {booking.status === 'pending' && <Clock className="h-3 w-3" />}
                                                {booking.status}
                                            </div>
                                            <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">
                                                ID: {booking._id.slice(-6)} &bull; {new Date(booking.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-8">
                                            <div className="w-20 h-20 bg-gray-50 rounded-[2rem] flex items-center justify-center border border-gray-100 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-all">
                                                <Building className="h-8 w-8 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                                            </div>
                                            <div>
                                                <h3 className="text-4xl font-black text-gray-900 tracking-tighter mb-1">
                                                    Room {booking.requestedRoomId?.roomNumber || 'Deleted'}
                                                </h3>
                                                <p className="text-sm font-black text-gray-400 uppercase tracking-widest">
                                                    {booking.requestedRoomId?.blockName || 'N/A'} &bull; Level {booking.requestedRoomId?.floorNumber || '0'}
                                                </p>
                                            </div>
                                        </div>

                                        {booking.reason && (
                                            <div className="p-5 bg-[#F8FAFC] rounded-2xl border border-gray-100">
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Submitted Rationale</p>
                                                <p className="text-sm text-gray-600 font-medium italic leading-relaxed">"{booking.reason}"</p>
                                            </div>
                                        )}
                                    </div>

                                    <div className="lg:w-[320px] flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-gray-100 pt-8 lg:pt-0 lg:pl-10">
                                        {booking.status === 'approved' && (
                                            <div className="space-y-6">
                                                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                                                    <p className="text-emerald-700 font-black text-sm tracking-tight mb-1">Access Granted</p>
                                                    <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Occupancy verified in system</p>
                                                </div>
                                                <Link to="/home" className="flex items-center justify-center gap-3 w-full py-4 bg-[#0F172A] text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-xl active:scale-95">
                                                    Enter Dashboard <ArrowLeft className="h-4 w-4 rotate-180" />
                                                </Link>
                                            </div>
                                        )}
                                        {booking.status === 'declined' && (
                                            <div className="space-y-4">
                                                <p className="text-rose-700 font-black text-sm tracking-tight">Allocation Rejected</p>
                                                {booking.adminMessage && (
                                                    <div className="p-4 bg-rose-50/50 rounded-2xl border border-rose-100">
                                                        <p className="text-[10px] font-black text-rose-400 uppercase mb-2">Admin Feedback</p>
                                                        <p className="text-xs text-rose-600 font-medium italic">"{booking.adminMessage}"</p>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                        {booking.status === 'pending' && (
                                            <div className="space-y-6 text-center lg:text-left">
                                                <div>
                                                    <p className="text-amber-700 font-black text-sm tracking-tight">Review In Progress</p>
                                                    <p className="text-xs text-gray-400 font-medium mt-2 leading-relaxed">System awaiting manual validation from the central administration office.</p>
                                                </div>
                                                <div className="flex gap-1 justify-center lg:justify-start">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0s' }}></div>
                                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default MyRequests;
