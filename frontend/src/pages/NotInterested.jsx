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
                    <div className="bg-gray-600 p-8 text-white flex items-center gap-4">
                        <XCircle className="w-8 h-8" />
                        <div>
                            <h1 className="text-3xl font-bold">Not Interested</h1>
                            <p className="text-gray-200 mt-1">Rooms you have chosen to ignore.</p>
                        </div>
                    </div>

                    <div className="p-8">
                        {lists.length === 0 ? (
                            <p className="text-gray-500 text-center py-8">You haven't ignored any rooms.</p>
                        ) : (
                            <div className="grid gap-4">
                                {lists.map(item => {
                                    const room = item.roomId;
                                    return (
                                        <div key={item._id} className="flex justify-between items-center p-4 border border-gray-200 rounded-xl bg-gray-50">
                                            <div>
                                                <h3 className="font-bold text-lg text-gray-900 line-through">{room.roomNumber}</h3>
                                                <p className="text-sm text-gray-500">{room.blockName}</p>
                                            </div>
                                            <button 
                                                onClick={() => handleRemove(room._id)}
                                                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-lg transition"
                                            >
                                                Restore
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
