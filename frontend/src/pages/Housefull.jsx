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
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-4xl mx-auto space-y-6">
                
                <div className="flex justify-between items-center">
                    <button 
                        onClick={() => navigate('/home')} 
                        className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium transition"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                    </button>
                </div>

                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="bg-red-600 p-8 text-white flex items-center gap-4">
                        <AlertTriangle className="w-8 h-8" />
                        <div>
                            <h1 className="text-3xl font-bold">Housefull Rooms</h1>
                            <p className="text-red-100 mt-1">Rooms that have reached maximum capacity.</p>
                        </div>
                    </div>

                    <div className="p-8">
                        {rooms.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">No rooms are currently full.</p>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {rooms.map(room => (
                                    <div key={room._id} className="p-4 border border-red-200 bg-red-50 rounded-xl text-center">
                                        <h3 className="font-bold text-xl text-red-900">{room.roomNumber}</h3>
                                        <p className="text-sm text-red-700">{room.blockName} &bull; Floor {room.floorNumber}</p>
                                        <div className="mt-3 inline-block px-3 py-1 bg-red-100 text-red-800 text-xs font-bold rounded-full uppercase tracking-wide border border-red-200">
                                            Full ({room.capacity}/{room.capacity})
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
