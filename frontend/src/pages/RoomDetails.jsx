import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Building, MapPin, Users, Heart, XCircle, CalendarCheck, AlertCircle, ArrowRight } from 'lucide-react';

const RoomDetails = () => {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [room, setRoom] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingReason, setBookingReason] = useState('');
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchRoom = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/rooms/${id}`);
                setRoom(res.data);
            } catch (err) {
                setMessage({ type: 'error', text: 'Failed to load room details.' });
            } finally {
                setLoading(false);
            }
        };
        fetchRoom();
    }, [id, user, navigate]);

    const handleBookRoom = async () => {
        if (room.vacantSeats === 0) {
            setMessage({ type: 'error', text: 'This room is full.' });
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/bookings', {
                studentId: user._id,
                requestedRoomId: room._id,
                reason: bookingReason
            });
            setMessage({ type: 'success', text: 'Booking request sent to Admin successfully!' });
            setBookingReason('');
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to send booking request.' });
        }
    };

    const handleSave = async () => {
        try {
            await axios.post('http://localhost:5000/api/lists/saved', { studentId: user._id, roomId: room._id });
            setMessage({ type: 'success', text: 'Room saved for later.' });
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to save room.' });
        }
    };

    const handleNotInterested = async () => {
        try {
            await axios.post('http://localhost:5000/api/lists/not-interested', { studentId: user._id, roomId: room._id });
            setMessage({ type: 'success', text: 'Room marked as not interested.' });
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to mark as not interested.' });
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!room) return <div className="min-h-screen flex items-center justify-center">Room not found.</div>;

    const isFull = room.vacantSeats === 0;

    return (
        <div className="min-h-screen bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8 font-sans">
            <style>{`
                @keyframes slideIn {
                    from { opacity: 0; transform: translateX(-20px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                .animate-slide-in {
                    animation: slideIn 0.5s ease-out forwards;
                }
            `}</style>

            <div className="max-w-5xl mx-auto space-y-10">

                {/* Header Navigation */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-3 text-gray-500 hover:text-indigo-600 font-black text-xs uppercase tracking-[0.2em] transition-all group"
                >
                    <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
                    Back to Inventory
                </button>

                {/* Main Card */}
                <div className="bg-white rounded-[3rem] shadow-2xl shadow-gray-200/50 border border-gray-100 overflow-hidden animate-fade-in">
                    <div className={`p-12 ${isFull ? 'bg-red-600' : 'bg-[#0F172A]'} text-white flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden`}>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        <div className="relative z-10 text-center md:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-white/10 backdrop-blur-md">
                                <Building className="w-3 h-3" /> {room.blockName}
                            </div>
                            <h1 className="text-6xl font-black tracking-tighter mb-4">Room {room.roomNumber}</h1>
                            <div className="flex items-center justify-center md:justify-start gap-6 text-indigo-200/60 font-bold text-sm uppercase tracking-widest">
                                <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Level {room.floorNumber}</span>
                                <span className="flex items-center gap-2"><Users className="w-4 h-4" /> {room.capacity} Total Seats</span>
                            </div>
                        </div>
                        <div className="relative z-10 bg-white/10 backdrop-blur-xl p-8 rounded-[2rem] border border-white/20 text-center min-w-[160px]">
                            <p className="text-6xl font-black tracking-tighter mb-1">{room.vacantSeats}</p>
                            <p className="text-[10px] uppercase tracking-[0.2em] font-black opacity-60">Vacant Now</p>
                        </div>
                    </div>

                    <div className="p-12 grid lg:grid-cols-12 gap-16">
                        {/* Info Section */}
                        <div className="lg:col-span-7 space-y-12">
                            <section>
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-8 flex items-center gap-4">
                                    Occupancy Intelligence <div className="h-px bg-gray-100 flex-grow"></div>
                                </h3>

                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 group hover:border-indigo-500 transition-colors">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Total Capacity</p>
                                        <div className="flex items-end gap-3">
                                            <span className="text-4xl font-black text-gray-900">{room.capacity}</span>
                                            <span className="text-sm font-bold text-gray-400 mb-1.5 uppercase">Students</span>
                                        </div>
                                    </div>
                                    <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 group hover:border-indigo-500 transition-colors">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Currently Allocated</p>
                                        <div className="flex items-end gap-3">
                                            <span className="text-4xl font-black text-indigo-600">{room.occupiedSeats}</span>
                                            <span className="text-sm font-bold text-gray-400 mb-1.5 uppercase">Residents</span>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] mb-8 flex items-center gap-4">
                                    Roommates Profile <div className="h-px bg-gray-100 flex-grow"></div>
                                </h3>
                                {room.listOfStudents && room.listOfStudents.length > 0 ? (
                                    <div className="grid gap-4">
                                        {room.listOfStudents.map((s, i) => (
                                            <div key={s._id} className="flex items-center justify-between p-5 bg-white border border-gray-100 rounded-2xl hover:shadow-lg transition-all animate-slide-in" style={{ animationDelay: `${i * 0.1}s` }}>
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-black">
                                                        {s.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-gray-900">{s.name}</p>
                                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{s.branch} • {s.rollNumber}</p>
                                                    </div>
                                                </div>
                                                <div className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-widest">Verified</div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-10 bg-gray-50 rounded-[2rem] border border-dashed border-gray-200 text-center">
                                        <Users className="w-8 h-8 text-gray-300 mx-auto mb-4" />
                                        <p className="text-gray-400 font-bold text-sm">Room is currently unoccupied.</p>
                                    </div>
                                )}
                            </section>
                        </div>

                        {/* Action Section */}
                        <div className="lg:col-span-5 space-y-10">
                            <div className="bg-[#F8FAFC] p-8 rounded-[2.5rem] border border-gray-100 space-y-8 sticky top-32">
                                <h3 className="text-2xl font-black text-gray-900 tracking-tighter">Secure Allocation</h3>

                                {message.text && (
                                    <div className={`p-5 rounded-2xl flex items-start gap-4 animate-slide-in ${message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-100' : 'bg-indigo-50 text-indigo-700 border border-indigo-100'}`}>
                                        <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                        <p className="text-xs font-bold leading-relaxed">{message.text}</p>
                                    </div>
                                )}

                                <div className="space-y-4">
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest ml-2">Allocation Rationale</label>
                                    <textarea
                                        className="w-full bg-white border border-gray-200 rounded-2xl p-5 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all text-sm min-h-[120px] placeholder-gray-300"
                                        placeholder="Briefly explain why you are requesting this specific room..."
                                        value={bookingReason}
                                        onChange={(e) => setBookingReason(e.target.value)}
                                        disabled={isFull}
                                    ></textarea>
                                </div>

                                <div className="space-y-4">
                                    <button
                                        onClick={handleBookRoom}
                                        disabled={isFull}
                                        className={`w-full py-5 rounded-[1.5rem] flex items-center justify-center gap-3 font-black text-xs uppercase tracking-widest text-white shadow-xl shadow-indigo-500/20 transition transform hover:-translate-y-1 active:scale-95 ${isFull ? 'bg-gray-400 cursor-not-allowed shadow-none' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                                    >
                                        <CalendarCheck className="w-5 h-5" />
                                        {isFull ? 'Locked (Full)' : 'Submit Booking Request'}
                                    </button>

                                    <div className="grid grid-cols-2 gap-4">
                                        <button onClick={handleSave} className="py-4 rounded-[1.25rem] flex items-center justify-center gap-2 font-black text-[10px] uppercase tracking-widest text-gray-600 bg-white border border-gray-200 hover:border-rose-500 hover:text-rose-500 transition-all">
                                            <Heart className="w-4 h-4" /> Save
                                        </button>
                                        <button onClick={handleNotInterested} className="py-4 rounded-[1.25rem] flex items-center justify-center gap-2 font-black text-[10px] uppercase tracking-widest text-gray-400 bg-white border border-gray-200 hover:bg-gray-50 transition-all">
                                            <XCircle className="w-4 h-4" /> Ignore
                                        </button>
                                    </div>
                                </div>

                                <div className="p-6 bg-white rounded-2xl border border-gray-100">
                                    <div className="flex gap-4">
                                        <div className="w-2 h-2 rounded-full bg-amber-400 mt-1 flex-shrink-0"></div>
                                        <p className="text-[10px] text-gray-400 font-bold leading-relaxed uppercase tracking-wider">
                                            Priority System: You can request multiple rooms. Our AI will prioritize your choices, but the warden will approve only one final allocation.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default RoomDetails;
