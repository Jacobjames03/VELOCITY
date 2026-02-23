import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, PlusCircle, Car, DollarSign, Home } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import BackButton from '../components/BackButton';

const DashboardHub = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
            <Navbar />
            <div className="flex-1 flex items-center justify-center p-4 pt-24 pb-20">
                <div className="max-w-6xl w-full">
                    <div className="mb-8">
                        <BackButton />
                    </div>
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Welcome, <span className="text-blue-500">{user?.name}</span>
                        </h1>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            What would you like to do today?
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Buyer Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-[#111] rounded-3xl p-8 border border-white/10 hover:border-blue-500/50 transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-32 bg-blue-500/5 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:bg-blue-500/10"></div>

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Search className="w-8 h-8 text-blue-500" />
                                </div>
                                <h2 className="text-3xl font-bold text-white mb-4">Find a Car</h2>
                                <p className="text-gray-400 mb-8 flex-1">
                                    Browse thousands of verified listings to find your next dream car. Filter by make, model, price, and more.
                                </p>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => navigate('/browse')}
                                    className="w-full bg-white text-black hover:bg-gray-200 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-white/10"
                                >
                                    <Car className="w-5 h-5" />
                                    Start Browsing
                                </motion.button>
                            </div>
                        </motion.div>

                        {/* Seller Card */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-[#111] rounded-3xl p-8 border border-white/10 hover:border-green-500/50 transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-32 bg-green-500/5 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:bg-green-500/10"></div>

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <DollarSign className="w-8 h-8 text-green-500" />
                                </div>
                                <h2 className="text-3xl font-bold text-white mb-4">List Your Car</h2>
                                <p className="text-gray-400 mb-8 flex-1">
                                    Ready to sell? Create a listing in minutes and reach thousands of potential buyers.
                                </p>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => navigate('/sell-car')}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20"
                                >
                                    <PlusCircle className="w-5 h-5" />
                                    Add New Listing
                                </motion.button>
                            </div>
                        </motion.div>
                    </div>

                    <div className="mt-12 text-center flex flex-col items-center gap-4">
                        <button
                            onClick={() => navigate('/my-listings')}
                            className="text-gray-400 hover:text-white transition-colors underline underline-offset-4"
                        >
                            View My Existing Listings
                        </button>

                        <button
                            onClick={() => navigate('/')}
                            className="text-gray-500 hover:text-white transition-colors text-sm flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/5"
                        >
                            <Home className="w-4 h-4" />
                            Return to Home
                        </button>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default DashboardHub;
