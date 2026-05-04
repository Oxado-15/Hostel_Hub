import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Building, Filter, LogOut, CheckCircle, Search, Clock, Home, Users, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StudentHome = () => {
    const { user, logout, updateUser } = useContext(AuthContext);
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [hasPending, setHasPending] = useState(false);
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

                // Also check for pending requests
                const bookingRes = await axios.get(`http://localhost:5000/api/bookings/student/${user._id}`);
                const pending = bookingRes.data.some(b => b.status === 'pending');
                setHasPending(pending);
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
        <div className="min-h-screen bg-[#F8FAFC] font-sans transition-colors duration-500">
            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
                }
                .stagger-1 { animation-delay: 0.1s; }
                .stagger-2 { animation-delay: 0.2s; }
                .stagger-3 { animation-delay: 0.3s; }
                .nav-glass {
                    background: rgba(255, 255, 255, 0.8);
                    backdrop-filter: blur(20px);
                    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
                }
            `}</style>

            {/* Premium Header */}
            <header className="nav-glass sticky top-0 z-50 transition-all duration-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex justify-between items-center">
                    <div className="flex items-center gap-4 group cursor-pointer" onClick={() => navigate('/home')}>
                        <div className="p-2.5 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-500/30 group-hover:rotate-12 transition-transform">
                            <Building className="h-6 w-6 text-white" />
                        </div>
                        <span className="font-black text-2xl tracking-tighter text-gray-900">HostelHub</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="hidden md:block text-right">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Authenticated Student</p>
                            <p className="text-sm font-bold text-gray-900">{user?.name || user?.rollNumber}</p>
                        </div>
                        <div className="h-10 w-px bg-gray-200 hidden md:block"></div>
                        <div className="flex items-center gap-2">
                            <button onClick={() => navigate('/about-me')} className="p-2.5 bg-gray-100 hover:bg-gray-200 rounded-xl transition text-gray-700 shadow-sm">
                                <Users className="h-5 w-5" />
                            </button>
                            <button onClick={handleLogout} className="p-2.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl transition shadow-sm">
                                <LogOut className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                {/* Allocation Banner */}
                {user?.roomAllocated ? (
                    <div className="mb-12 bg-[#0F172A] text-white p-8 rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row justify-between items-center gap-6 animate-fade-in-up relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                        <div className="flex items-center gap-6 relative z-10">
                            <div className="p-5 bg-indigo-600 rounded-[1.5rem] shadow-xl shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                                <CheckCircle className="h-10 w-10 text-white" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-black tracking-tight">Accommodation Secured.</h2>
                                <p className="text-indigo-200/60 font-medium mt-1">You have been successfully allocated to a room. Welcome home!</p>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate(`/room/${user.roomAllocated._id || user.roomAllocated}`)}
                            className="bg-white text-black px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-xl relative z-10"
                        >
                            Explore Room Details
                        </button>
                    </div>
                ) : hasPending && (
                    <div className="mb-12 bg-amber-50 border border-amber-200 p-8 rounded-[2.5rem] shadow-xl shadow-amber-500/5 flex flex-col md:flex-row justify-between items-center gap-6 animate-fade-in-up">
                        <div className="flex items-center gap-6">
                            <div className="p-5 bg-amber-100 rounded-[1.5rem] text-amber-600">
                                <Clock className="h-10 w-10 animate-pulse" />
                            </div>
                            <div>
                                <h2 className="text-3xl font-black tracking-tight text-amber-900">Request Under Review</h2>
                                <p className="text-amber-700/60 font-medium mt-1 uppercase text-[10px] tracking-widest">Awaiting administrative validation for your allocation.</p>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate('/my-requests')}
                            className="bg-amber-600 text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-amber-700 transition-all shadow-lg active:scale-95"
                        >
                            Track Request
                        </button>
                    </div>
                )}

                {/* Navigation & Controls Section */}
                <div className="bg-white p-2 rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100 mb-12 animate-fade-in-up stagger-1 flex flex-col xl:flex-row gap-4 items-center">
                    <div className="flex flex-wrap items-center gap-2 p-2 bg-gray-50 rounded-[1.5rem] w-full xl:w-auto">
                        <button onClick={() => navigate('/home')} className="flex items-center gap-2 px-6 py-3 bg-white text-indigo-600 rounded-[1.25rem] shadow-sm font-black text-xs uppercase tracking-widest border border-indigo-100">
                            <Home className="h-4 w-4" /> All Rooms
                        </button>
                        <button onClick={() => navigate('/my-requests')} className="flex items-center gap-2 px-6 py-3 text-gray-500 hover:text-indigo-600 rounded-[1.25rem] font-black text-xs uppercase tracking-widest transition-colors">
                            <Clock className="h-4 w-4" /> Requests
                        </button>
                        <button onClick={() => navigate('/saved')} className="flex items-center gap-2 px-6 py-3 text-gray-500 hover:text-rose-500 rounded-[1.25rem] font-black text-xs uppercase tracking-widest transition-colors">
                            Saved
                        </button>
                        <button onClick={() => navigate('/housefull')} className="flex items-center gap-2 px-6 py-3 text-gray-500 hover:text-red-600 rounded-[1.25rem] font-black text-xs uppercase tracking-widest transition-colors">
                            Full
                        </button>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4 w-full xl:w-auto ml-auto px-4 py-2">
                        <div className="relative group w-full sm:w-64">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search room ID..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-12 pr-6 py-3 w-full bg-gray-50 border border-transparent rounded-[1.25rem] text-sm focus:bg-white focus:border-indigo-100 focus:ring-4 focus:ring-indigo-50 outline-none transition-all"
                            />
                        </div>

                        <div className="relative group w-full sm:w-48">
                            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                            <select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                className="pl-12 pr-6 py-3 w-full bg-gray-50 border border-transparent rounded-[1.25rem] text-sm focus:bg-white focus:border-indigo-100 outline-none transition-all appearance-none cursor-pointer"
                            >
                                <option value="All">All Blocks</option>
                                <option value="Junior Block">Junior Block</option>
                                <option value="Senior Block">Senior Block</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Grid Header */}
                <div className="flex flex-col sm:flex-row justify-between items-end mb-8 gap-4 animate-fade-in-up stagger-2 px-2">
                    <div>
                        <h3 className="text-3xl font-black text-gray-900 tracking-tight">Available Inventory</h3>
                        <div className="flex gap-4 mt-4">
                            <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                                <span className="h-2.5 w-2.5 rounded-full bg-green-500 shadow-lg shadow-green-500/40"></span> 0% Occupied
                            </div>
                            <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                                <span className="h-2.5 w-2.5 rounded-full bg-red-500 shadow-lg shadow-red-500/40"></span> 100% Occupied
                            </div>
                        </div>
                    </div>
                    {search === '' && filter === 'All' && (
                        <span className="px-4 py-2 bg-gray-100 rounded-full text-[10px] font-black text-gray-500 uppercase tracking-widest border border-gray-200">
                            Showing Top 10 Results
                        </span>
                    )}
                </div>

                {/* Premium Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8 animate-fade-in-up stagger-3">
                    {displayRooms.map((room, index) => {
                        const statusColorClass = getStatusColor(room.capacity, room.occupiedSeats);
                        const progress = (room.occupiedSeats / room.capacity) * 100;

                        return (
                            <div
                                key={room._id}
                                onClick={() => navigate(`/room/${room._id}`)}
                                style={{ animationDelay: `${0.4 + (index * 0.05)}s` }}
                                className="group bg-white rounded-[2rem] p-6 shadow-xl shadow-gray-200/40 border border-gray-100 hover:border-indigo-500 transition-all duration-500 cursor-pointer transform hover:-translate-y-3 hover:shadow-2xl animate-fade-in-up relative overflow-hidden"
                            >
                                <div className="flex justify-between items-start mb-10">
                                    <div className="p-4 bg-gray-50 rounded-2xl group-hover:bg-indigo-600 transition-colors">
                                        <Building className="h-6 w-6 text-gray-400 group-hover:text-white" />
                                    </div>
                                    <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${room.vacantSeats === 0 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                                        {room.vacantSeats === 0 ? 'Housefull' : `${room.vacantSeats} Free`}
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <h4 className="text-3xl font-black text-gray-900 tracking-tighter mb-1 group-hover:text-indigo-600 transition-colors">{room.roomNumber}</h4>
                                    <div className="flex items-center gap-2 text-gray-400 font-bold text-xs uppercase tracking-widest">
                                        <span>{room.blockName}</span>
                                        <span className="h-1 w-1 bg-gray-300 rounded-full"></span>
                                        <span>FL {room.floorNumber}</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                        <span>Occupancy</span>
                                        <span>{room.occupiedSeats}/{room.capacity}</span>
                                    </div>
                                    <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full ${statusColorClass} transition-all duration-1000 ease-out`}
                                            style={{ width: `${progress}%` }}
                                        ></div>
                                    </div>
                                </div>

                                {/* Arrow Indicator */}
                                <div className="absolute bottom-6 right-6 translate-x-12 group-hover:translate-x-0 transition-transform duration-500">
                                    <ArrowRight className="h-5 w-5 text-indigo-600" />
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
