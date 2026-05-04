import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { XCircle, ArrowLeft, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NotInterested = () => {
    const { user } = useContext(AuthContext);
    const [lists, setLists] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchLists();
    }, [user, navigate]);

    const fetchLists = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/lists/not-interested/${user._id}`);
            setLists(res.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching lists", error);
            setLoading(false);
        }
    };

    const handleRemove = async (roomId) => {
        try {
            await axios.delete(`http://localhost:5000/api/lists/not-interested/${user._id}/${roomId}`);
            fetchLists();
        } catch (error) {
            alert('Failed to remove room');
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8 font-sans">
            <style>{`
                @keyframes slideInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-slide-up {
                    animation: slideInUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
                }
            `}</style>

            <div className="max-w-4xl mx-auto space-y-10">

                <button
                    onClick={() => navigate('/home')}
                    className="flex items-center gap-3 text-gray-500 hover:text-indigo-600 font-black text-xs uppercase tracking-[0.2em] transition-all group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Terminal
                </button>

                <div className="bg-white rounded-[3rem] shadow-2xl shadow-gray-200/50 border border-gray-100 overflow-hidden animate-fade-in">
                    <div className="bg-[#1E293B] p-12 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        <div className="relative z-10 flex items-center gap-6">
                            <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
                                <XCircle className="w-8 h-8 text-gray-400" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-black tracking-tighter">Archive Repository</h1>
                                <p className="text-gray-400 font-medium mt-1 uppercase text-xs tracking-widest">Units excluded from your active search</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-12">
                        {lists.length === 0 ? (
                            <div className="py-20 text-center space-y-6">
                                <XCircle className="w-16 h-16 text-gray-100 mx-auto" />
                                <p className="text-gray-400 font-black text-sm uppercase tracking-widest leading-relaxed">
                                    Archive is empty.<br />No units have been excluded yet.
                                </p>
                            </div>
                        ) : (
                            <div className="grid gap-6">
                                {lists.map((item, i) => {
                                    const room = item.roomId;
                                    return (
                                        <div key={item._id} className="group flex justify-between items-center p-8 bg-[#F8FAFC] border border-gray-100 rounded-[2.5rem] transition-all duration-500 animate-slide-up hover:bg-white hover:shadow-xl hover:shadow-gray-200/50" style={{ animationDelay: `${i * 0.05}s` }}>
                                            <div className="flex items-center gap-8">
                                                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-xl font-black text-gray-300 shadow-sm border border-gray-100 group-hover:text-gray-400 transition-all">
                                                    {room.roomNumber}
                                                </div>
                                                <div>
                                                    <h3 className="font-black text-lg text-gray-400 line-through tracking-tight group-hover:text-gray-500 transition-all">{room.blockName}</h3>
                                                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Status: Excluded from primary view</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleRemove(room._id)}
                                                className="px-8 py-4 bg-white border border-gray-200 text-gray-400 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50 rounded-2xl transition-all font-black text-[10px] uppercase tracking-widest shadow-sm"
                                            >
                                                Restore Unit
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotInterested;
