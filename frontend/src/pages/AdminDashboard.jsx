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
        <div className="min-h-screen bg-gray-50 font-sans">
            {/* Header */}
            <header className="bg-indigo-950 text-white shadow-md sticky top-0 z-30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <Shield className="h-6 w-6 text-indigo-400" />
                        <span className="font-bold text-xl tracking-tight">Admin Portal</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-indigo-200 hidden sm:inline-block">{user?.name}</span>
                        <button onClick={handleLogout} className="flex items-center gap-1 text-sm bg-indigo-900 hover:bg-indigo-800 px-3 py-2 rounded-lg transition border border-indigo-700">
                            <LogOut className="h-4 w-4" /> Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                <div className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Booking Requests</h2>
                        <p className="text-gray-500 text-sm">Review and manage student accommodation requests.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <a 
                            href="http://localhost:5000/api/export/excel" 
                            target="_blank" 
                            rel="noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 transition font-medium"
                        >
                            <FileText className="w-4 h-4" /> Export Excel
                        </a>
                        <a 
                            href="http://localhost:5000/api/export/pdf" 
                            target="_blank" 
                            rel="noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-rose-50 text-rose-700 border border-rose-200 rounded-lg hover:bg-rose-100 transition font-medium"
                        >
                            <FileText className="w-4 h-4" /> Export PDF
                        </a>
                    </div>
                </div>

                <div className="space-y-12">
                    {/* Pending Section */}
                    <section>
                        <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2 flex items-center gap-2">
                            Pending Requests 
                            <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-0.5 rounded-full">{pendingRequests.length}</span>
                        </h3>
                        
                        {pendingRequests.length === 0 ? (
                            <div className="bg-white p-8 rounded-xl border border-gray-100 text-center text-gray-500">
                                No pending requests at the moment.
                            </div>
                        ) : (
                            <div className="grid gap-4">
                                {pendingRequests.map(req => (
                                    <div key={req._id} className="bg-white p-6 rounded-xl border border-indigo-100 shadow-sm flex flex-col md:flex-row justify-between md:items-center gap-6">
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow">
                                            <div>
                                                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Student</p>
                                                <p className="font-bold text-gray-900 text-lg">{req.studentId?.name || 'Unknown'}</p>
                                                <p className="text-sm text-gray-600">{req.studentId?.rollNumber} &bull; {req.studentId?.branch || 'N/A'}</p>
                                                {req.reason && <p className="text-sm text-gray-500 mt-2 italic border-l-2 border-gray-200 pl-2">"{req.reason}"</p>}
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Requested Room</p>
                                                <p className="font-bold text-gray-900 text-lg">{req.requestedRoomId?.roomNumber}</p>
                                                <p className="text-sm text-gray-600">{req.requestedRoomId?.blockName} &bull; Vacant: {req.requestedRoomId?.vacantSeats}</p>
                                            </div>
                                        </div>

                                        <div className="flex gap-3 md:flex-col lg:flex-row">
                                            <button 
                                                onClick={() => handleApprove(req._id)}
                                                disabled={processingId === req._id}
                                                className="flex-1 lg:flex-none flex items-center justify-center gap-1 bg-green-600 text-white px-5 py-2.5 rounded-lg hover:bg-green-700 transition font-medium disabled:opacity-50"
                                            >
                                                {processingId === req._id ? '...' : <><Check className="w-4 h-4" /> Approve</>}
                                            </button>
                                            <button 
                                                onClick={() => handleDecline(req._id)}
                                                disabled={processingId === req._id}
                                                className="flex-1 lg:flex-none flex items-center justify-center gap-1 bg-red-50 text-red-600 border border-red-200 px-5 py-2.5 rounded-lg hover:bg-red-100 transition font-medium disabled:opacity-50"
                                            >
                                                {processingId === req._id ? '...' : <><X className="w-4 h-4" /> Decline</>}
                                            </button>
                                        </div>
                                        
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* History Section */}
                    <section>
                        <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Recent History</h3>
                        
                        {historyRequests.length === 0 ? (
                            <p className="text-gray-500 italic">No request history found.</p>
                        ) : (
                            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Resolved</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {historyRequests.map(req => (
                                            <tr key={req._id}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                    {req.studentId?.name} ({req.studentId?.rollNumber})
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {req.requestedRoomId?.roomNumber}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                        req.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                    }`}>
                                                        {req.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {req.resolvedAt ? new Date(req.resolvedAt).toLocaleDateString() : 'N/A'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>
                </div>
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
