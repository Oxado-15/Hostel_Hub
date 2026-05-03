import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Building, Clock, CheckCircle, XCircle, ArrowLeft, Info } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const MyRequests = () => {
    const { user } = useContext(AuthContext);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchBookings = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/bookings/student/${user._id}`);
                setBookings(res.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching bookings", error);
                setLoading(false);
            }
        };

        fetchBookings();
    }, [user, navigate]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            {/* Header */}
            <header className="bg-indigo-600 text-white shadow-md">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
                    <Link to="/home" className="p-2 hover:bg-indigo-500 rounded-full transition">
                        <ArrowLeft className="h-6 w-6" />
                    </Link>
                    <div className="flex items-center gap-2">
                        <Clock className="h-6 w-6" />
                        <span className="font-bold text-xl tracking-tight">My Booking Requests</span>
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Request Status Tracker</h2>
                    <p className="text-gray-500">You can request multiple rooms. However, the admin will only approve one room. Once approved, all your other pending requests will be automatically closed.</p>
                </div>

                {bookings.length === 0 ? (
                    <div className="bg-white p-12 rounded-2xl border border-gray-200 text-center shadow-sm">
                        <div className="bg-indigo-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Info className="h-8 w-8 text-indigo-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No Requests Found</h3>
                        <p className="text-gray-500 mb-6">You haven't made any room booking requests yet.</p>
                        <Link to="/home" className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition">
                            Browse Rooms
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {bookings.map((booking) => (
                            <div key={booking._id} className={`bg-white rounded-2xl border-2 p-6 shadow-sm transition-all ${
                                booking.status === 'approved' ? 'border-green-200 bg-green-50/10' : 
                                booking.status === 'declined' ? 'border-red-100' : 'border-gray-100'
                            }`}>
                                <div className="flex flex-col md:flex-row justify-between gap-6">
                                    <div className="flex-grow">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
                                                booking.status === 'approved' ? 'bg-green-100 text-green-700' :
                                                booking.status === 'declined' ? 'bg-red-100 text-red-700' :
                                                'bg-yellow-100 text-yellow-700'
                                            }`}>
                                                {booking.status === 'approved' && <CheckCircle className="h-3 w-3" />}
                                                {booking.status === 'declined' && <XCircle className="h-3 w-3" />}
                                                {booking.status === 'pending' && <Clock className="h-3 w-3" />}
                                                {booking.status}
                                            </div>
                                            <span className="text-gray-400 text-xs">
                                                Submitted on {new Date(booking.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="bg-gray-100 p-4 rounded-xl">
                                                <Building className="h-8 w-8 text-gray-400" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900">
                                                    Room {booking.requestedRoomId?.roomNumber || 'Unknown'}
                                                </h3>
                                                <p className="text-gray-500 font-medium">
                                                    {booking.requestedRoomId?.blockName} &bull; Floor {booking.requestedRoomId?.floorNumber}
                                                </p>
                                            </div>
                                        </div>

                                        {booking.reason && (
                                            <div className="mt-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                                <p className="text-xs font-bold text-gray-400 uppercase mb-1">Your Message:</p>
                                                <p className="text-sm text-gray-600 italic">"{booking.reason}"</p>
                                            </div>
                                        )}
                                    </div>

                                    <div className="md:w-64 flex flex-col justify-center border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                                        {booking.status === 'approved' && (
                                            <div className="text-center md:text-left">
                                                <p className="text-green-700 font-bold mb-1">Allocation Confirmed!</p>
                                                <p className="text-sm text-gray-500">You have been successfully allocated to this room.</p>
                                                <Link to="/home" className="mt-4 inline-block text-indigo-600 font-bold text-sm hover:underline">
                                                    View in Dashboard &rarr;
                                                </Link>
                                            </div>
                                        )}
                                        {booking.status === 'declined' && (
                                            <div>
                                                <p className="text-red-700 font-bold mb-1 text-center md:text-left">Request Declined</p>
                                                {booking.adminMessage && (
                                                    <p className="text-sm text-gray-500 bg-red-50/50 p-3 rounded-lg border border-red-50 italic text-center md:text-left">
                                                        "{booking.adminMessage}"
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                        {booking.status === 'pending' && (
                                            <div className="text-center md:text-left">
                                                <p className="text-yellow-700 font-bold mb-1">Pending Approval</p>
                                                <p className="text-sm text-gray-500">The admin is currently reviewing your request for this room.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default MyRequests;
