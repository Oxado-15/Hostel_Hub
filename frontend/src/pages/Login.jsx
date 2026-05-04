import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Building, Shield, User as UserIcon, Lock, Mail, ArrowRight } from 'lucide-react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Login = () => {
    const [loginType, setLoginType] = useState('student'); // 'student' or 'admin'
    const [identifier, setIdentifier] = useState(''); // Roll Number or Email
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    // Check if the route implies an admin login
    React.useEffect(() => {
        if (location.pathname.includes('/admin/login')) {
            setLoginType('admin');
        }
    }, [location]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const credentials = loginType === 'admin'
                ? { email: identifier, password }
                : { identifier, password };

            const user = await login(credentials, loginType);

            if (user.role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate('/home');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 font-sans relative overflow-hidden">
            {/* Animated Blobs Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-blob"></div>
                <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-purple-600/20 rounded-full blur-[100px] animate-blob animation-delay-2000"></div>
                <div className="absolute top-[40%] left-[20%] w-[25%] h-[25%] bg-pink-600/10 rounded-full blur-[80px] animate-blob animation-delay-4000"></div>
            </div>

            <div className="glass-dark rounded-[2.5rem] shadow-2xl w-full max-w-md overflow-hidden z-10 border border-white/10 animate-fade-in">
                <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-10 text-center relative">
                    <Link to="/" className="absolute top-6 left-6 text-white/60 hover:text-white transition-colors bg-white/10 p-2 rounded-full hover:bg-white/20">
                        <ArrowRight className="w-4 h-4 rotate-180" />
                    </Link>
                    <div className="inline-flex p-4 bg-white/10 rounded-2xl mb-6 backdrop-blur-xl border border-white/20">
                        <Building className="mx-auto h-10 w-10 text-white" />
                    </div>
                    <h2 className="text-3xl font-black text-white tracking-tighter">HostelHub</h2>
                    <p className="text-indigo-100/60 text-sm mt-3 font-medium uppercase tracking-widest">Portal Authentication</p>
                </div>

                <div className="p-10">
                    {/* Role Toggle */}
                    <div className="flex p-1.5 bg-white/5 rounded-2xl mb-10 border border-white/5">
                        <button
                            onClick={() => { setLoginType('student'); setError(''); }}
                            className={`flex-1 flex justify-center items-center gap-2 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all duration-300 ${loginType === 'student' ? 'bg-indigo-600 text-white shadow-[0_0_20px_-5px_rgba(79,70,229,0.5)]' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            <UserIcon className="w-4 h-4" /> Student
                        </button>
                        <button
                            onClick={() => { setLoginType('admin'); setError(''); }}
                            className={`flex-1 flex justify-center items-center gap-2 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all duration-300 ${loginType === 'admin' ? 'bg-indigo-600 text-white shadow-[0_0_20px_-5px_rgba(79,70,229,0.5)]' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            <Shield className="w-4 h-4" /> Staff
                        </button>
                    </div>

                    {error && (
                        <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold rounded-xl text-center animate-shake">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {loginType === 'student' ? (
                            <div className="space-y-2">
                                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Email or Roll Number</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <UserIcon className="h-5 w-5 text-gray-600 group-focus-within:text-indigo-500 transition-colors" />
                                    </div>
                                    <input
                                        type="text"
                                        required
                                        className="pl-12 w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all text-white placeholder-gray-600"
                                        placeholder="e.g. yourname@gmail.com"
                                        value={identifier}
                                        onChange={(e) => setIdentifier(e.target.value)}
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Admin Email</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-600 group-focus-within:text-indigo-500 transition-colors" />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        className="pl-12 w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all text-white placeholder-gray-600"
                                        placeholder="admin123@gmail.com"
                                        value={identifier}
                                        onChange={(e) => setIdentifier(e.target.value)}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-600 group-focus-within:text-indigo-500 transition-colors" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    className="pl-12 w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all text-white placeholder-gray-600"
                                    placeholder={loginType === 'student' ? '••••••••' : 'qwerty@07'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-3 py-5 px-6 rounded-2xl shadow-xl text-sm font-black uppercase tracking-widest text-white bg-indigo-600 hover:bg-indigo-700 transition-all transform hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:translate-y-0"
                        >
                            {loading ? (
                                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>Verify Identity <ArrowRight className="w-4 h-4" /></>
                            )}
                        </button>
                    </form>

                    {loginType === 'student' && (
                        <p className="mt-10 text-center text-[10px] text-gray-600 font-bold leading-relaxed uppercase tracking-widest">
                            New users will be registered automatically <br /> upon first authentication.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};


export default Login;
