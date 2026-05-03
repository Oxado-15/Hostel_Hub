import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, BookOpen, Hash, Building, Calendar, Lock, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AboutMe = () => {
    const { user, updateUser } = useContext(AuthContext); // we use updateUser to refresh context
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        rollNumber: '',
        branch: '',
        section: '',
        collegeCode: '',
        admissionYear: '',
        password: ''
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchProfile = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/users/${user._id}`);
                const data = res.data;
                setFormData({
                    name: data.name || '',
                    email: data.email || '',
                    rollNumber: data.rollNumber || '',
                    branch: data.branch || '',
                    section: data.section || '',
                    collegeCode: data.collegeCode || '',
                    admissionYear: data.admissionYear || '',
                    password: ''
                });
                setLoading(false);
            } catch (error) {
                console.error("Error fetching profile", error);
                setLoading(false);
            }
        };

        fetchProfile();
    }, [user, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage({ type: '', text: '' });

        try {
            const res = await axios.put(`http://localhost:5000/api/users/${user._id}`, formData);
            updateUser(res.data); // Update AuthContext state correctly
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
            setSaving(false);
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Error updating profile' });
            setSaving(false);
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading profile...</div>;

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-3xl mx-auto space-y-6">
                
                <button 
                    onClick={() => navigate('/home')} 
                    className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium transition"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </button>

                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="bg-indigo-600 p-8 text-white">
                        <h1 className="text-3xl font-bold">My Profile</h1>
                        <p className="text-indigo-100 mt-2">Update your details to enable email login.</p>
                    </div>

                    <div className="p-8">
                        {message.text && (
                            <div className={`mb-6 p-4 rounded-lg text-sm font-medium ${message.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <input 
                                            type="text" name="name" required
                                            value={formData.name} onChange={handleChange}
                                            className="pl-10 w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <input 
                                            type="email" name="email" required disabled
                                            value={formData.email} onChange={handleChange}
                                            className="pl-10 w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded-lg focus:ring-0 outline-none text-gray-500 cursor-not-allowed"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number</label>
                                    <div className="relative">
                                        <Hash className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <input 
                                            type="text" name="rollNumber" required placeholder="e.g., 210001"
                                            value={formData.rollNumber} onChange={handleChange}
                                            className="pl-10 w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Branch</label>
                                    <div className="relative">
                                        <BookOpen className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <input 
                                            type="text" name="branch" required placeholder="e.g., CSE"
                                            value={formData.branch} onChange={handleChange}
                                            className="pl-10 w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
                                    <div className="relative">
                                        <Hash className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <input 
                                            type="text" name="section" required placeholder="e.g., A"
                                            value={formData.section} onChange={handleChange}
                                            className="pl-10 w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">College Code</label>
                                    <div className="relative">
                                        <Building className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <input 
                                            type="text" name="collegeCode"
                                            value={formData.collegeCode} onChange={handleChange}
                                            className="pl-10 w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Admission Year</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <input 
                                            type="text" name="admissionYear"
                                            value={formData.admissionYear} onChange={handleChange}
                                            className="pl-10 w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-gray-100">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Security</h3>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Update Password (Optional)</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                        <input 
                                            type="password" name="password" placeholder="Leave blank to keep current"
                                            value={formData.password} onChange={handleChange}
                                            className="pl-10 w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={saving}
                                className="w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-white shadow-lg transition transform hover:-translate-y-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70"
                            >
                                {saving ? 'Saving...' : 'Save Profile'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutMe;
