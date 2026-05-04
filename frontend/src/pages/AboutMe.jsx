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
        <div className="min-h-screen bg-[#F8FAFC] py-16 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-4xl mx-auto space-y-10">

                <button
                    onClick={() => navigate('/home')}
                    className="flex items-center gap-3 text-gray-500 hover:text-indigo-600 font-black text-xs uppercase tracking-[0.2em] transition-all group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to Terminal
                </button>

                <div className="bg-white rounded-[3rem] shadow-2xl shadow-gray-200/50 border border-gray-100 overflow-hidden animate-fade-in">
                    <div className="bg-[#0F172A] p-12 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        <div className="relative z-10">
                            <h1 className="text-4xl font-black tracking-tighter">Academic Profile</h1>
                            <p className="text-indigo-200/60 font-medium mt-2 uppercase text-xs tracking-widest">Manage your global identity and credentials</p>
                        </div>
                    </div>

                    <div className="p-12">
                        {message.text && (
                            <div className={`mb-10 p-6 rounded-2xl text-xs font-black uppercase tracking-widest animate-slide-in ${message.type === 'error' ? 'bg-red-50 text-red-700 border border-red-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'}`}>
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-12">
                            <section>
                                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-10 flex items-center gap-4">
                                    Primary Information <div className="h-px bg-gray-100 flex-grow"></div>
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Full Legal Name</label>
                                        <div className="relative group">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300 group-focus-within:text-indigo-500 transition-colors" />
                                            <input
                                                type="text" name="name" required
                                                value={formData.name} onChange={handleChange}
                                                className="pl-12 w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-bold"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">System Identifier (Email)</label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-200" />
                                            <input
                                                type="email" name="email" required disabled
                                                value={formData.email} onChange={handleChange}
                                                className="pl-12 w-full px-5 py-4 bg-gray-100 border border-gray-100 rounded-2xl text-sm font-bold text-gray-400 cursor-not-allowed outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Roll Number / UID</label>
                                        <div className="relative group">
                                            <Hash className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300 group-focus-within:text-indigo-500 transition-colors" />
                                            <input
                                                type="text" name="rollNumber" required placeholder="e.g., 210001"
                                                value={formData.rollNumber} onChange={handleChange}
                                                className="pl-12 w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-bold"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Academic Branch</label>
                                        <div className="relative group">
                                            <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300 group-focus-within:text-indigo-500 transition-colors" />
                                            <input
                                                type="text" name="branch" required placeholder="e.g., CSE"
                                                value={formData.branch} onChange={handleChange}
                                                className="pl-12 w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-bold"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-10 flex items-center gap-4">
                                    Administrative Details <div className="h-px bg-gray-100 flex-grow"></div>
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Section</label>
                                        <input
                                            type="text" name="section" required placeholder="e.g., A"
                                            value={formData.section} onChange={handleChange}
                                            className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-bold"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">College Code</label>
                                        <input
                                            type="text" name="collegeCode" placeholder="e.g., KEC"
                                            value={formData.collegeCode} onChange={handleChange}
                                            className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-bold"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Batch Year</label>
                                        <input
                                            type="text" name="admissionYear" placeholder="e.g., 2021"
                                            value={formData.admissionYear} onChange={handleChange}
                                            className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-bold"
                                        />
                                    </div>
                                </div>
                            </section>

                            <div className="pt-10 border-t border-gray-100">
                                <div className="flex flex-col md:flex-row items-center gap-10">
                                    <div className="flex-grow space-y-2">
                                        <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Access Credentials</label>
                                        <div className="relative group">
                                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300 group-focus-within:text-indigo-500 transition-colors" />
                                            <input
                                                type="password" name="password" placeholder="Leave blank to maintain current access"
                                                value={formData.password} onChange={handleChange}
                                                className="pl-12 w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 outline-none transition-all text-sm font-bold"
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="w-full md:w-auto px-12 py-5 bg-indigo-600 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-500/20 transition transform hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:translate-y-0"
                                    >
                                        {saving ? 'Syncing...' : 'Update Repository'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default AboutMe;
