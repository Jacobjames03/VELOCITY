import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Tag, ArrowRight, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import BackButton from '../components/BackButton';

const UserChoicePage = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 relative">
            <BackButton className="absolute top-8 left-8" />
            <button
                onClick={handleLogout}
                className="absolute top-8 right-8 flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors group"
            >
                <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Logout
            </button>
            <div className="max-w-4xl w-full">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">What would you like to do?</h1>
                    <p className="text-xl text-gray-400">Choose your path to get started</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Buy Option */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/buyer-dashboard')}
                        className="bg-[#111] border border-white/10 rounded-3xl p-8 cursor-pointer hover:border-blue-500/50 hover:bg-[#151515] transition-all group"
                    >
                        <div className="h-48 rounded-2xl bg-gradient-to-br from-blue-900/20 to-cyan-900/20 flex items-center justify-center mb-8 group-hover:from-blue-900/30 group-hover:to-cyan-900/30 transition-colors">
                            <ShoppingBag className="w-20 h-20 text-blue-500" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-4">I want to Buy</h2>
                        <p className="text-gray-400 mb-8 text-lg">
                            Browse thousands of verified listings, compare prices, and find your dream car today.
                        </p>
                        <div className="flex items-center text-blue-500 font-semibold text-lg group-hover:translate-x-2 transition-transform">
                            Browse Cars <ArrowRight className="w-5 h-5 ml-2" />
                        </div>
                    </motion.div>

                    {/* Sell Option */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/dashboard')}
                        className="bg-[#111] border border-white/10 rounded-3xl p-8 cursor-pointer hover:border-purple-500/50 hover:bg-[#151515] transition-all group"
                    >
                        <div className="h-48 rounded-2xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 flex items-center justify-center mb-8 group-hover:from-purple-900/30 group-hover:to-pink-900/30 transition-colors">
                            <Tag className="w-20 h-20 text-purple-500" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-4">I want to Sell</h2>
                        <p className="text-gray-400 mb-8 text-lg">
                            List your car for sale, manage your listings, and connect with potential buyers easily.
                        </p>
                        <div className="flex items-center text-purple-500 font-semibold text-lg group-hover:translate-x-2 transition-transform">
                            List My Car <ArrowRight className="w-5 h-5 ml-2" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default UserChoicePage;
