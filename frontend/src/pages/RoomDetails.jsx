import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Building, MapPin, Users, Heart, XCircle, CalendarCheck, AlertCircle } from 'lucide-react';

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
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-4xl mx-auto space-y-6">
                
                {/* Header Navigation */}
                <button 
                    onClick={() => navigate(-1)} 
                    className="text-indigo-600 hover:text-indigo-800 font-medium transition"
                >
                    &larr; Back to Rooms
                </button>

                {/* Main Card */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className={`p-8 ${isFull ? 'bg-red-600' : 'bg-indigo-600'} text-white flex justify-between items-center`}>
                        <div>
                            <h1 className="text-4xl font-extrabold tracking-tight mb-2">Room {room.roomNumber}</h1>
                            <div className="flex items-center gap-4 text-indigo-100">
                                <span className="flex items-center gap-1"><Building className="w-4 h-4" /> {room.blockName}</span>
                                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> Floor {room.floorNumber}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-5xl font-black">{room.vacantSeats}</p>
                            <p className="text-sm uppercase tracking-wider font-semibold opacity-80">Vacant Seats</p>
                        </div>
                    </div>

                    <div className="p-8 grid md:grid-cols-2 gap-12">
                        {/* Info Section */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-gray-900 border-b pb-2">Room Status</h3>
                            
                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                                <div className="flex items-center gap-3">
                                    <Users className="text-indigo-600 w-6 h-6" />
                                    <span className="font-semibold text-gray-700">Capacity</span>
                                </div>
                                <span className="font-bold text-xl">{room.capacity}</span>
                            </div>
                            
                            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                                <div className="flex items-center gap-3">
                                    <Users className="text-gray-400 w-6 h-6" />
                                    <span className="font-semibold text-gray-700">Occupied</span>
                                </div>
                                <span className="font-bold text-xl">{room.occupiedSeats}</span>
                            </div>

                            <div className="pt-4">
                                <h4 className="font-bold text-gray-900 mb-3">Current Students in Room</h4>
                                {room.listOfStudents && room.listOfStudents.length > 0 ? (
                                    <ul className="space-y-2">
                                        {room.listOfStudents.map(s => (
                                            <li key={s._id} className="text-gray-600 flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
                                                {s.name} ({s.branch} - {s.rollNumber})
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-gray-500 italic">No students are currently allocated to this room.</p>
                                )}
                            </div>
                        </div>

                        {/* Action Section */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-gray-900 border-b pb-2">Actions</h3>
                            
                            {message.text && (
                                <div className={`p-4 rounded-lg flex items-start gap-3 ${message.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                                    <p className="text-sm font-medium">{message.text}</p>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Why do you want this room? (Optional)</label>
                                <textarea 
                                    className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-indigo-600 outline-none transition"
                                    rows="3"
                                    placeholder="E.g., I want to stay with my friends..."
                                    value={bookingReason}
                                    onChange={(e) => setBookingReason(e.target.value)}
                                    disabled={isFull}
                                ></textarea>
                            </div>

                            <button 
                                onClick={handleBookRoom}
                                disabled={isFull}
                                className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-lg text-white shadow-lg transition transform hover:-translate-y-1 ${isFull ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'}`}
                            >
                                <CalendarCheck className="w-6 h-6" /> 
                                {isFull ? 'Room Full' : 'Book This Room'}
                            </button>

                            <div className="grid grid-cols-2 gap-4">
                                <button onClick={handleSave} className="py-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
                                    <Heart className="w-5 h-5 text-rose-500" /> Save
                                </button>
                                <button onClick={handleNotInterested} className="py-3 rounded-xl flex items-center justify-center gap-2 font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition">
                                    <XCircle className="w-5 h-5 text-gray-500" /> Ignore
                                </button>
                            </div>

                            <p className="mt-4 text-xs text-gray-500 bg-gray-50 p-3 rounded-lg border border-gray-100 italic">
                                <b>Priority Queue:</b> You can request multiple rooms. The admin will approve only one. Once approved, your other requests will be automatically declined.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default RoomDetails;
