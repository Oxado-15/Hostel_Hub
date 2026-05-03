import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Building, Filter, LogOut, CheckCircle, Search, Clock, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StudentHome = () => {
    const { user, logout, updateUser } = useContext(AuthContext);
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        
        const fetchRooms = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/rooms');
                setRooms(res.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching rooms", error);
                setLoading(false);
            }
        };

        const fetchUserStatus = async () => {
            if (!user) return;
            try {
                const res = await axios.get(`http://localhost:5000/api/users/${user._id}`);
                // If DB has roomAllocated but context doesn't, update context!
                if (res.data.roomAllocated !== user.roomAllocated) {
                    updateUser(res.data);
                }
            } catch (error) {
                console.error("Error checking user status", error);
            }
        };

        fetchRooms();
        fetchUserStatus();

        // POLL for updates every 5 seconds to reflect Admin changes across all students
        const interval = setInterval(() => {
            fetchRooms();
            fetchUserStatus();
        }, 5000);

        return () => clearInterval(interval);
    }, [user, navigate, updateUser]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const getStatusColor = (capacity, occupied) => {
        const vacant = capacity - occupied;
        if (vacant === 0) return 'bg-red-500'; // Full
        if (vacant <= capacity / 2) return 'bg-orange-500'; // Less than half vacant
        if (occupied > 0) return 'bg-yellow-500'; // More than half vacant, but some occupied
        return 'bg-green-500'; // Empty
    };

    const filteredRooms = rooms
        .filter(r => filter === 'All' ? true : r.blockName === filter)
        .filter(r => search === '' ? true : r.roomNumber.toLowerCase().includes(search.toLowerCase()));

    const displayRooms = search === '' && filter === 'All' ? filteredRooms.slice(0, 10) : filteredRooms;

    if (loading) return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-indigo-50">
            <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-indigo-900 font-bold animate-pulse">Synchronizing Room Data...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 font-sans transition-colors duration-500">
            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fadeInUp 0.6s ease-out forwards;
                }
                .stagger-1 { animation-delay: 0.1s; }
                .stagger-2 { animation-delay: 0.2s; }
                .stagger-3 { animation-delay: 0.3s; }
            `}</style>

            {/* Header */}
            <header className="bg-indigo-600 text-white shadow-md sticky top-0 z-30 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer">
                        <Building className="h-6 w-6" />
                        <span className="font-bold text-xl tracking-tight">HostelHub</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-indigo-100 hidden sm:inline-block">Welcome, {user?.name || user?.rollNumber}</span>
                        <button onClick={() => navigate('/about-me')} className="text-sm bg-indigo-500 hover:bg-indigo-400 px-3 py-2 rounded-lg transition text-white shadow-sm">
                            Profile
                        </button>
                        <button onClick={handleLogout} className="flex items-center gap-1 text-sm bg-indigo-700 hover:bg-indigo-800 px-3 py-2 rounded-lg transition shadow-sm">
                            <LogOut className="h-4 w-4" /> Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Allocation Banner */}
                {user?.roomAllocated && (
                    <div className="mb-8 bg-gradient-to-r from-green-600 to-teal-600 text-white p-6 rounded-2xl shadow-lg flex justify-between items-center animate-fade-in-up">
                        <div className="flex items-center gap-4">
                            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-md">
                                <CheckCircle className="h-8 w-8" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold tracking-tight">Congratulations!</h2>
                                <p className="text-green-100">You have been successfully allocated a room. Check details in your profile.</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => navigate(`/room/${user.roomAllocated}`)}
                            className="bg-white text-green-700 px-6 py-2 rounded-xl font-bold hover:bg-green-50 transition transform hover:scale-105 active:scale-95 shadow-md"
                        >
                            View Room
                        </button>
                    </div>
                )}

                {/* Controls */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 animate-fade-in-up stagger-1">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Room Dashboard</h2>
                        <p className="text-gray-500 text-sm">Real-time room availability synced across all students.</p>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3">
                        <button onClick={() => navigate('/my-requests')} className="px-3 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-lg hover:bg-indigo-100 transition flex items-center gap-1 shadow-sm">
                            <Clock className="h-4 w-4" /> My Requests
                        </button>
                        <button onClick={() => navigate('/saved')} className="px-3 py-1.5 text-sm font-medium text-rose-600 bg-rose-50 border border-rose-100 rounded-lg hover:bg-rose-100 transition shadow-sm">Saved Rooms</button>
                        <button onClick={() => navigate('/not-interested')} className="px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-100 border border-gray-200 rounded-lg hover:bg-gray-200 transition shadow-sm">Ignored</button>
                        <button onClick={() => navigate('/housefull')} className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 border border-red-100 rounded-lg hover:bg-red-100 transition shadow-sm">Housefull</button>
                        
                        <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-2 bg-gray-50 flex-grow sm:flex-grow-0 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
                            <Search className="h-4 w-4 text-gray-400" />
                            <input 
                                type="text"
                                placeholder="Search room..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="bg-transparent text-sm text-gray-700 py-2 w-full sm:w-32 outline-none border-none"
                            />
                        </div>

                        <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-2 bg-gray-50 hover:bg-gray-100 transition-colors">
                            <Filter className="h-4 w-4 text-gray-400" />
                            <select 
                                value={filter} 
                                onChange={(e) => setFilter(e.target.value)}
                                className="bg-transparent text-sm text-gray-700 focus:ring-0 block py-2 outline-none border-none cursor-pointer"
                            >
                                <option value="All">All Blocks</option>
                                <option value="Junior Block">Junior Block</option>
                                <option value="Senior Block">Senior Block</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Color Legend */}
                <div className="flex flex-wrap justify-between items-center mb-6 animate-fade-in-up stagger-2">
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-green-500 shadow-sm shadow-green-200"></span> Empty</div>
                        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-yellow-500 shadow-sm shadow-yellow-200"></span> Partially Filled</div>
                        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-orange-500 shadow-sm shadow-orange-200"></span> Almost Full</div>
                        <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-500 shadow-sm shadow-red-200"></span> Full</div>
                    </div>
                    {search === '' && filter === 'All' && (
                        <p className="text-gray-500 text-sm italic">Showing top 10 available rooms. Use search/filter to see more.</p>
                    )}
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 animate-fade-in-up stagger-3">
                    {displayRooms.map((room, index) => {
                        const statusColorClass = getStatusColor(room.capacity, room.occupiedSeats);
                        return (
                            <div 
                                key={room._id} 
                                onClick={() => navigate(`/room/${room._id}`)}
                                style={{ animationDelay: `${0.4 + (index * 0.05)}s` }}
                                className="group relative bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 overflow-hidden animate-fade-in-up"
                            >
                                {/* Top accent bar based on status */}
                                <div className={`absolute top-0 left-0 w-full h-2 ${statusColorClass} transition-colors duration-500`}></div>
                                
                                <div className="mt-2 mb-5">
                                    <h3 className="text-2xl font-black text-gray-900 tracking-tight group-hover:text-indigo-600 transition-colors">{room.roomNumber}</h3>
                                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">{room.blockName}</p>
                                    <p className="text-[10px] text-gray-400 font-medium">Floor {room.floorNumber}</p>
                                </div>
                                
                                <div className="flex justify-between items-end border-t border-gray-50 pt-4">
                                    <div>
                                        <p className={`text-3xl font-black leading-none ${room.vacantSeats === 0 ? 'text-gray-300' : 'text-indigo-600'}`}>
                                            {room.vacantSeats}
                                        </p>
                                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-1">Vacant</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-black text-gray-400">
                                            {room.occupiedSeats}/{room.capacity}
                                        </p>
                                        <div className="w-12 h-1 bg-gray-100 rounded-full mt-1 overflow-hidden">
                                            <div 
                                                className={`h-full ${statusColorClass} transition-all duration-1000`}
                                                style={{ width: `${(room.occupiedSeats / room.capacity) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

            </main>
        </div>
    );
};

export default StudentHome;
