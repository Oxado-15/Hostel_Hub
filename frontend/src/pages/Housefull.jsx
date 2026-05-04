import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Housefull = () => {
    const { user } = useContext(AuthContext);
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchRooms();
    }, [user, navigate]);

    const fetchRooms = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/rooms');
            // Filter only housefull rooms
            setRooms(res.data.filter(r => r.vacantSeats === 0));
            setLoading(false);
        } catch (error) {
            console.error("Error fetching rooms", error);
            setLoading(false);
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
                    <div className="bg-red-600 p-12 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        <div className="relative z-10 flex items-center gap-6">
                            <div className="p-4 bg-white/20 backdrop-blur-md rounded-2xl border border-white/20">
                                <AlertTriangle className="w-8 h-8" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-black tracking-tighter">Capacity Limit</h1>
                                <p className="text-red-100/60 font-medium mt-1 uppercase text-xs tracking-widest">Locked units due to full occupancy</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-12">
                        {rooms.length === 0 ? (
                            <div className="py-20 text-center space-y-6">
                                <AlertTriangle className="w-16 h-16 text-gray-100 mx-auto" />
                                <p className="text-gray-400 font-black text-sm uppercase tracking-widest leading-relaxed">
                                    All systems clear.<br />No rooms are currently at maximum capacity.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                                {rooms.map((room, i) => (
                                    <div key={room._id} className="p-6 bg-red-50/50 border border-red-100 rounded-[2rem] text-center animate-slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
                                        <h3 className="font-black text-3xl text-red-900 tracking-tighter mb-1">{room.roomNumber}</h3>
                                        <p className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-4">{room.blockName} &bull; L{room.floorNumber}</p>
                                        <div className="inline-flex px-4 py-1.5 bg-red-100 text-red-700 text-[10px] font-black rounded-full uppercase tracking-[0.2em] border border-red-200 shadow-sm">
                                            {room.capacity}/{room.capacity} Full
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};


export default Housefull;
