import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Heart, ArrowLeft, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SavedRooms = () => {
    const { user } = useContext(AuthContext);
    const [savedRooms, setSavedRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchSavedRooms();
    }, [user, navigate]);

    const fetchSavedRooms = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/lists/saved/${user._id}`);
            setSavedRooms(res.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching saved rooms", error);
            setLoading(false);
        }
    };

    const handleRemove = async (roomId) => {
        try {
            await axios.delete(`http://localhost:5000/api/lists/saved/${user._id}/${roomId}`);
            fetchSavedRooms();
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
                    <div className="bg-rose-500 p-12 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        <div className="relative z-10 flex items-center gap-6">
                            <div className="p-4 bg-white/20 backdrop-blur-md rounded-2xl border border-white/20">
                                <Heart className="w-8 h-8 fill-white" />
                            </div>
                            <div>
                                <h1 className="text-4xl font-black tracking-tighter">Your Wishlist</h1>
                                <p className="text-rose-100/60 font-medium mt-1 uppercase text-xs tracking-widest">Rooms reserved for your consideration</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-12">
                        {savedRooms.length === 0 ? (
                            <div className="py-20 text-center space-y-6">
                                <Heart className="w-16 h-16 text-gray-100 mx-auto" />
                                <p className="text-gray-400 font-black text-sm uppercase tracking-widest leading-relaxed">
                                    Your list is currently empty.<br />Bookmark rooms to see them here.
                                </p>
                            </div>
                        ) : (
                            <div className="grid gap-6">
                                {savedRooms.map((item, i) => {
                                    const room = item.roomId;
                                    return (
                                        <div key={item._id} className="group flex justify-between items-center p-6 bg-[#F8FAFC] border border-gray-100 rounded-[2rem] hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 hover:border-rose-200 transition-all duration-500 animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                                            <div
                                                className="cursor-pointer flex items-center gap-6 flex-grow"
                                                onClick={() => navigate(`/room/${room._id}`)}
                                            >
                                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-2xl font-black text-gray-900 shadow-sm border border-gray-100 group-hover:bg-rose-50 group-hover:text-rose-600 transition-all">
                                                    {room.roomNumber}
                                                </div>
                                                <div>
                                                    <h3 className="font-black text-xl text-gray-900 tracking-tight">{room.blockName}</h3>
                                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                                        <span className={room.vacantSeats > 0 ? 'text-emerald-500' : 'text-rose-400'}>
                                                            {room.vacantSeats} Seats Vacant
                                                        </span>
                                                        &bull;
                                                        <span>Level {room.floorNumber}</span>
                                                    </p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleRemove(room._id)}
                                                className="p-4 text-gray-300 hover:text-rose-500 hover:bg-rose-50 rounded-2xl transition-all"
                                                title="Remove from wishlist"
                                            >
                                                <Trash2 className="w-5 h-5" />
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

export default SavedRooms;
