import { motion } from 'framer-motion';
import { Car, ArrowLeft } from 'lucide-react';
import LoginForm from '../components/Auth/LoginForm';
import SignupForm from '../components/Auth/SignupForm';
import { Link } from 'react-router-dom';

import { useLocation, useNavigate } from 'react-router-dom';

const AuthPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const isLogin = location.pathname === '/login';

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center relative overflow-hidden py-20 px-4">
            {/* ... Background Elements ... */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-black to-purple-900/20"></div>
                <img
                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1920&auto=format&fit=crop"
                    alt="Luxury Car Background"
                    className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 backdrop-blur-sm bg-black/40"></div>
            </div>

            <Link to="/" className="absolute top-6 left-6 md:top-8 md:left-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors z-20 group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-blue-600/20 group-hover:border-blue-500/50 transition-all">
                    <ArrowLeft className="w-4 h-4" />
                </div>
                <span className="font-medium hidden md:block">Back to Home</span>
            </Link>

            <div className="relative z-10 w-full max-w-md">
                <div className="text-center mb-8">
                    <Link to="/" className="inline-flex items-center gap-2 mb-4 group">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                            <Car className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-white">
                            Auto<span className="text-blue-500">Trade</span>
                        </span>
                    </Link>
                    <h2 className="text-3xl font-bold text-white mb-2">
                        {isLogin ? 'Welcome Back' : 'Create Account'}
                    </h2>
                    <p className="text-gray-400">
                        {isLogin ? 'Enter your details to access your account' : 'Join the #1 trusted car marketplace'}
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl relative overflow-hidden"
                >
                    {/* Glass sheen effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>

                    {isLogin ? <LoginForm /> : <SignupForm switchToLogin={() => navigate('/login')} />}

                    <div className="mt-6 text-center">
                        <p className="text-gray-400 text-sm">
                            {isLogin ? "New here? " : "Already have an account? "}
                            <Link
                                to={isLogin ? '/signup' : '/login'}
                                className="ml-2 text-blue-400 hover:text-blue-300 font-medium transition-colors"
                            >
                                {isLogin ? 'Create an account' : 'Login'}
                            </Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AuthPage;
