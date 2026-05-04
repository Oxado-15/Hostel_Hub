import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Building, LogOut, Check, X, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [processingId, setProcessingId] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/login');
            return;
        }
        fetchRequests();
    }, [user, navigate]);

    const fetchRequests = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/requests');
            setRequests(res.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching requests", error);
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleApprove = async (id) => {
        if (processingId) return;
        setProcessingId(id);
        try {
            await axios.post(`http://localhost:5000/api/admin/requests/${id}/approve`);
            await fetchRequests(); // wait for refresh
            setProcessingId(null);
        } catch (error) {
            alert(error.response?.data?.message || 'Error approving request');
            setProcessingId(null);
        }
    };

    const handleDecline = async (id) => {
        if (processingId) return;
        const reason = prompt('Reason for declining (optional):');
        if (reason !== null) {
            setProcessingId(id);
            try {
                await axios.post(`http://localhost:5000/api/admin/requests/${id}/decline`, { adminMessage: reason });
                await fetchRequests(); // refresh
                setProcessingId(null);
            } catch (error) {
                alert(error.response?.data?.message || 'Error declining request');
                setProcessingId(null);
            }
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading requests...</div>;

    const pendingRequests = requests.filter(r => r.status === 'pending');
    const historyRequests = requests.filter(r => r.status !== 'pending');

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans transition-colors duration-500">
            <style>{`
                @keyframes slideInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-slide-up {
                    animation: slideInUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
                }
                .nav-glass {
                    background: rgba(15, 23, 42, 0.95);
                    backdrop-filter: blur(20px);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                }
            `}</style>

            {/* Admin Header */}
            <header className="nav-glass sticky top-0 z-50 transition-all duration-300 shadow-2xl">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex justify-between items-center">
                    <div className="flex items-center gap-4 group cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
                        <div className="p-2.5 bg-indigo-500 rounded-2xl shadow-lg shadow-indigo-500/30 group-hover:rotate-12 transition-transform">
                            <Shield className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <span className="font-black text-2xl tracking-tighter text-white block leading-none">WardenPortal</span>
                            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mt-1">Hostel Management v2.0</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden md:block text-right">
                            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Master Admin</p>
                            <p className="text-sm font-bold text-white">{user?.name}</p>
                        </div>
                        <div className="h-10 w-px bg-white/10 hidden md:block"></div>
                        <button onClick={handleLogout} className="flex items-center gap-2 p-3 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all shadow-sm border border-red-500/20 font-bold text-xs uppercase tracking-widest">
                            <LogOut className="h-4 w-4" /> Sign Out
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">

                {/* Analytics & Export Bar */}
                <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col lg:flex-row justify-between items-center gap-8 animate-slide-up">
                    <div className="text-center lg:text-left">
                        <h2 className="text-4xl font-black text-gray-900 tracking-tighter">Queue Management</h2>
                        <p className="text-gray-400 font-medium mt-2">Oversee room allocations and student requests in real-time.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <a
                            href="http://localhost:5000/api/export/excel"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-3 px-8 py-4 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-[1.5rem] hover:bg-emerald-600 hover:text-white transition-all transform hover:-translate-y-1 active:scale-95 font-black text-xs uppercase tracking-widest shadow-lg shadow-emerald-500/10"
                        >
                            <FileText className="w-4 h-4" /> Sheet
                        </a>
                        <a
                            href="http://localhost:5000/api/export/pdf"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-3 px-8 py-4 bg-rose-50 text-rose-700 border border-rose-100 rounded-[1.5rem] hover:bg-rose-600 hover:text-white transition-all transform hover:-translate-y-1 active:scale-95 font-black text-xs uppercase tracking-widest shadow-lg shadow-rose-500/10"
                        >
                            <FileText className="w-4 h-4" /> Document
                        </a>
                    </div>
                </div>

                {/* Pending Requests Section */}
                <section className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
                    <div className="flex items-center justify-between mb-8 px-4">
                        <h3 className="text-xl font-black text-gray-900 uppercase tracking-widest flex items-center gap-4">
                            Active Requests
                            <span className="bg-indigo-600 text-white text-[10px] px-3 py-1 rounded-full shadow-lg shadow-indigo-500/30">{pendingRequests.length}</span>
                        </h3>
                    </div>

                    {pendingRequests.length === 0 ? (
                        <div className="bg-white p-20 rounded-[3rem] border border-dashed border-gray-200 text-center shadow-inner">
                            <FileText className="w-16 h-16 text-gray-200 mx-auto mb-6" />
                            <p className="text-gray-400 font-black text-sm uppercase tracking-widest">Inbox Zero. All requests cleared.</p>
                        </div>
                    ) : (
                        <div className="grid gap-8">
                            {pendingRequests.map((req, i) => (
                                <div key={req._id} className="group bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/40 flex flex-col xl:flex-row justify-between xl:items-center gap-10 hover:border-indigo-500 transition-all duration-500 animate-slide-up" style={{ animationDelay: `${0.2 + (i * 0.1)}s` }}>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 flex-grow">
                                        <div className="space-y-4">
                                            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">Applicant Details</p>
                                            <div>
                                                <h4 className="font-black text-gray-900 text-2xl group-hover:text-indigo-600 transition-colors">{req.studentId?.name || 'Incomplete Profile'}</h4>
                                                <p className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">{req.studentId?.rollNumber} &bull; {req.studentId?.branch || 'General'}</p>
                                            </div>
                                            {req.reason && (
                                                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 italic text-gray-500 text-xs leading-relaxed">
                                                    "{req.reason}"
                                                </div>
                                            )}
                                        </div>
                                        <div className="space-y-4">
                                            <p className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em]">Room Intent</p>
                                            <div className="p-6 bg-[#F8FAFC] rounded-[2rem] border border-gray-100 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-all">
                                                <h4 className="font-black text-gray-900 text-3xl mb-1 tracking-tighter">{req.requestedRoomId?.roomNumber}</h4>
                                                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{req.requestedRoomId?.blockName} &bull; {req.requestedRoomId?.vacantSeats} Seats Vacant</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-4 min-w-[280px]">
                                        <button
                                            onClick={() => handleApprove(req._id)}
                                            disabled={processingId === req._id}
                                            className="flex-1 flex items-center justify-center gap-3 bg-[#0F172A] text-white px-8 py-5 rounded-2xl hover:bg-emerald-600 transition-all font-black text-xs uppercase tracking-widest shadow-xl active:scale-95 disabled:opacity-50"
                                        >
                                            {processingId === req._id ? <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div> : <><Check className="w-4 h-4" /> Finalize</>}
                                        </button>
                                        <button
                                            onClick={() => handleDecline(req._id)}
                                            disabled={processingId === req._id}
                                            className="p-5 bg-white border border-gray-200 text-gray-400 hover:text-red-600 hover:bg-red-50 hover:border-red-100 rounded-2xl transition-all shadow-sm disabled:opacity-50"
                                        >
                                            {processingId === req._id ? '...' : <X className="w-5 h-5" />}
                                        </button>
                                    </div>

                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* History Section */}
                <section className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
                    <h3 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-8 px-4 flex items-center gap-4">
                        Resolution Audit <div className="h-px bg-gray-100 flex-grow"></div>
                    </h3>

                    {historyRequests.length === 0 ? (
                        <p className="text-gray-400 font-bold italic px-4">No audit trail available for previous cycles.</p>
                    ) : (
                        <div className="bg-white rounded-[3rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="min-w-full">
                                    <thead>
                                        <tr className="bg-gray-50/50 border-b border-gray-100">
                                            <th className="px-10 py-6 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Student Subject</th>
                                            <th className="px-10 py-6 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Room Reference</th>
                                            <th className="px-10 py-6 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">System Status</th>
                                            <th className="px-10 py-6 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Timestamp</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {historyRequests.map(req => (
                                            <tr key={req._id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-10 py-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-black text-gray-500 uppercase">
                                                            {req.studentId?.name ? req.studentId.name.charAt(0) : '?'}
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-gray-900">{req.studentId?.name || 'N/A'}</p>
                                                            <p className="text-[10px] font-black text-gray-400 uppercase">{req.studentId?.rollNumber}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-10 py-6 text-sm font-bold text-gray-600">
                                                    {req.requestedRoomId?.roomNumber || 'Deleted Room'}
                                                </td>
                                                <td className="px-10 py-6">
                                                    <span className={`px-4 py-1.5 inline-flex text-[10px] font-black uppercase tracking-widest rounded-full ${req.status === 'approved' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                                                        }`}>
                                                        {req.status}
                                                    </span>
                                                </td>
                                                <td className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                                    {req.resolvedAt ? new Date(req.resolvedAt).toLocaleDateString() : 'N/A'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
};

// Simple Shield icon fallback if needed
const Shield = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
);

export default AdminDashboard;
