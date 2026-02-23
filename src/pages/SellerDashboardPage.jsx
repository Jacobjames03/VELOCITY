import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Trash2, Edit, Plus, Fuel, Gauge, LogOut, Home, User, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BackButton from '../components/BackButton';

const SellerDashboardPage = () => {
    const { user, logout, isLoading: authLoading } = useAuth();
    const navigate = useNavigate();
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [carToDelete, setCarToDelete] = useState(null);
    const [activeTab, setActiveTab] = useState('listings');

    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/login');
        }
    }, [user, authLoading, navigate]);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/cars/user');
                setCars(response.data);
            } catch (err) {
                console.error(err);
                setError('Failed to fetch your listings');
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchCars();
        }
    }, [user]);

    const handleDeleteClick = (carId) => {
        setCarToDelete(carId);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!carToDelete) return;

        try {
            await axios.delete(`http://localhost:5000/api/cars/${carToDelete}`);
            setCars(cars.filter(car => car._id !== carToDelete));
            setIsDeleteModalOpen(false);
            setCarToDelete(null);
        } catch (err) {
            console.error(err);
            alert("Failed to delete listing");
        }
    };

    if (authLoading || loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">Loading...</div>;

    return (
        <div className="min-h-screen bg-[#0a0a0a]">
            {/* Account Details Modal */}
            <AnimatePresence>
                {isAccountModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                        onClick={() => setIsAccountModalOpen(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-[#111] border border-white/10 p-8 rounded-2xl w-full max-w-md relative shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setIsAccountModalOpen(false)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                                <User className="w-6 h-6 text-blue-500" />
                                My Account
                            </h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Full Name</label>
                                    <div className="text-white font-medium text-lg border-b border-white/10 pb-2">{user?.name}</div>
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Email Address</label>
                                    <div className="text-white font-medium text-lg border-b border-white/10 pb-2">{user?.email}</div>
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Phone Number</label>
                                    <div className="text-white font-medium text-lg border-b border-white/10 pb-2">{user?.phone || "Not provided"}</div>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsAccountModalOpen(false)}
                                className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors"
                            >
                                Close
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Delete Confirmation Modal */}
            <AnimatePresence>
                {isDeleteModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                        onClick={() => setIsDeleteModalOpen(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-[#111] border border-white/10 p-8 rounded-2xl w-full max-w-sm relative shadow-2xl text-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Trash2 className="w-8 h-8 text-red-500" />
                            </div>

                            <h2 className="text-xl font-bold text-white mb-2">Delete Listing?</h2>
                            <p className="text-gray-400 mb-8">
                                Are you sure you want to delete this car? This action cannot be undone.
                            </p>

                            <div className="flex gap-4">
                                <button
                                    onClick={() => setIsDeleteModalOpen(false)}
                                    className="flex-1 bg-white/5 hover:bg-white/10 text-white font-medium py-3 rounded-xl transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={confirmDelete}
                                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-3 rounded-xl transition-colors shadow-lg shadow-red-600/20"
                                >
                                    Delete
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Navbar />
            <div className="pt-24 pb-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-6">
                        <BackButton />
                    </div>

                    <div className="mb-10">
                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                            Welcome, <span className="text-blue-500">{user?.name}</span>
                        </h1>
                        <p className="text-gray-400">Manage your car listings and messages</p>
                    </div>

                    {/* Dashboard Toolbar */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                        <button
                            onClick={() => navigate('/')}
                            className="flex items-center justify-center gap-2 bg-[#111] hover:bg-[#1a1a1a] border border-white/10 hover:border-blue-500/50 text-white p-4 rounded-xl transition-all group"
                        >
                            <Home className="w-5 h-5 text-blue-500 group-hover:scale-110 transition-transform" />
                            <span className="font-medium">Go to Home</span>
                        </button>

                        <button
                            onClick={() => setIsAccountModalOpen(true)}
                            className="flex items-center justify-center gap-2 bg-[#111] hover:bg-[#1a1a1a] border border-white/10 hover:border-blue-500/50 text-white p-4 rounded-xl transition-all group"
                        >
                            <User className="w-5 h-5 text-blue-500 group-hover:scale-110 transition-transform" />
                            <span className="font-medium">My Account Details</span>
                        </button>

                        <button
                            onClick={() => {
                                logout();
                                navigate('/');
                            }}
                            className="flex items-center justify-center gap-2 bg-[#111] hover:bg-red-500/10 border border-white/10 hover:border-red-500/50 text-red-500 p-4 rounded-xl transition-all group"
                        >
                            <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            <span className="font-medium">Sign Out</span>
                        </button>
                    </div>

                    <div className="flex gap-4 mb-8 border-b border-white/10">
                        <button
                            onClick={() => setActiveTab('listings')}
                            className={`pb-4 px-2 font-medium transition-colors relative ${activeTab === 'listings' ? 'text-blue-500' : 'text-gray-400 hover:text-white'}`}
                        >
                            My Listings
                            {activeTab === 'listings' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500" />}
                        </button>

                    </div>

                    {activeTab === 'listings' && (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-white">My Listings</h2>
                                <button
                                    onClick={() => navigate('/sell')}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20"
                                >
                                    <Plus className="w-5 h-5" /> Sell Car
                                </button>
                            </div>

                            {error && <div className="text-red-500 text-center mb-6">{error}</div>}

                            {cars.length === 0 ? (
                                <div className="text-center py-20 bg-[#111] rounded-2xl border border-white/5">
                                    <p className="text-gray-400 text-lg mb-4">You haven't listed any cars yet.</p>
                                    <button
                                        onClick={() => navigate('/sell')}
                                        className="text-blue-500 hover:text-blue-400 font-medium"
                                    >
                                        Create your first listing &rarr;
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    <AnimatePresence>
                                        {cars.map((car) => (
                                            <motion.div
                                                key={car._id}
                                                initial={{ opacity: 0, scale: 0.95 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.95 }}
                                                layout
                                                className="bg-[#111] rounded-2xl overflow-hidden border border-white/5 group hover:border-blue-500/30 transition-all"
                                            >
                                                <div className="relative aspect-[4/3] overflow-hidden bg-gray-900">
                                                    {car.images?.[0] ? (
                                                        <img
                                                            src={car.images[0]}
                                                            alt={`${car.basicInfo.brand} ${car.basicInfo.model}`}
                                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                            onError={(e) => {
                                                                e.target.onerror = null;
                                                                e.target.src = "https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?auto=format&fit=crop&w=800&q=80"; // Fallback image
                                                            }}
                                                            referrerPolicy="no-referrer"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-gray-500 bg-gray-900">
                                                            <span className="text-sm">No Image</span>
                                                        </div>
                                                    )}
                                                    <div className="absolute top-3 right-3 flex gap-2">
                                                        <button
                                                            onClick={() => handleDeleteClick(car._id)}
                                                            className="p-2 rounded-full bg-red-500/80 text-white hover:bg-red-600 transition-colors backdrop-blur-md"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => navigate(`/edit-car/${car._id}`)}
                                                            className="p-2 rounded-full bg-blue-500/80 text-white hover:bg-blue-600 transition-colors backdrop-blur-md"
                                                        >
                                                            <Edit className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="p-5">
                                                    <h3 className="text-lg font-semibold text-white mb-1 truncate">
                                                        {car.basicInfo.year} {car.basicInfo.brand} {car.basicInfo.model}
                                                    </h3>
                                                    <div className="text-2xl font-bold text-blue-400 mb-4">
                                                        ${car.price.toLocaleString()}
                                                    </div>

                                                    <div className="flex items-center justify-between text-sm text-gray-400 border-t border-white/5 pt-4">
                                                        <div className="flex items-center gap-1.5">
                                                            <Gauge className="w-4 h-4 text-gray-500" />
                                                            <span>{car.specs.mileage.toLocaleString()} km</span>
                                                        </div>
                                                        <div className="flex items-center gap-1.5">
                                                            <Fuel className="w-4 h-4 text-gray-500" />
                                                            <span>{car.specs.fuelType}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default SellerDashboardPage;
