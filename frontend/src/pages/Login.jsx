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
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute -top-[10%] -right-[5%] w-96 h-96 rounded-full bg-indigo-100 blur-3xl opacity-50"></div>
                <div className="absolute -bottom-[10%] -left-[5%] w-96 h-96 rounded-full bg-purple-100 blur-3xl opacity-50"></div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden z-10 border border-gray-100">
                <div className="bg-indigo-600 p-8 text-center relative">
                    <Link to="/" className="absolute top-4 left-4 text-white/80 hover:text-white transition">
                        &larr; Back
                    </Link>
                    <Building className="mx-auto h-12 w-12 text-white mb-4" />
                    <h2 className="text-2xl font-bold text-white tracking-tight">HostelHub</h2>
                    <p className="text-indigo-100 text-sm mt-2">Welcome back! Please login to continue.</p>
                </div>

                <div className="p-8">
                    {/* Role Toggle */}
                    <div className="flex p-1 bg-gray-100 rounded-lg mb-8">
                        <button
                            onClick={() => { setLoginType('student'); setError(''); }}
                            className={`flex-1 flex justify-center items-center gap-2 py-2 text-sm font-semibold rounded-md transition-all ${loginType === 'student' ? 'bg-white text-indigo-600 shadow' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <UserIcon className="w-4 h-4" /> Student
                        </button>
                        <button
                            onClick={() => { setLoginType('admin'); setError(''); }}
                            className={`flex-1 flex justify-center items-center gap-2 py-2 text-sm font-semibold rounded-md transition-all ${loginType === 'admin' ? 'bg-white text-indigo-600 shadow' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            <Shield className="w-4 h-4" /> Admin
                        </button>
                    </div>

                    {error && (
                        <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {loginType === 'student' ? (
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email (First time) or Roll Number</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <UserIcon className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input 
                                        type="text" 
                                        required
                                        className="pl-10 w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition"
                                        placeholder="e.g. yourname@gmail.com"
                                        value={identifier}
                                        onChange={(e) => setIdentifier(e.target.value)}
                                    />
                                </div>
                            </div>
                        ) : (
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Admin Email</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input 
                                        type="email" 
                                        required
                                        className="pl-10 w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition"
                                        placeholder="admin123@gmail.com"
                                        value={identifier}
                                        onChange={(e) => setIdentifier(e.target.value)}
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400" />
                                </div>
                                <input 
                                    type="password" 
                                    required
                                    className="pl-10 w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition"
                                    placeholder={loginType === 'student' ? 'Any password for first time' : 'qwerty@07'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 transition disabled:opacity-70"
                        >
                            {loading ? 'Authenticating...' : 'Login'} 
                            {!loading && <ArrowRight className="w-4 h-4" />}
                        </button>
                    </form>

                    {loginType === 'student' && (
                        <p className="mt-6 text-center text-xs text-gray-500">
                            First time logging in? Enter your email and a password to auto-register. You must update your profile with your Roll Number later.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Login;
