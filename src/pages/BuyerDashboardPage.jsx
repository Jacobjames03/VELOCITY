import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import axios from 'axios';
import {
    LayoutDashboard,
    Heart,
    Settings,
    Search,
    User,
    LogOut,
    ChevronRight,
    MapPin,
    Calendar,
    Gauge,
    Fuel
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BookingModal from '../components/BookingModal';
import BackButton from '../components/BackButton';


const BuyerDashboardPage = ({ initialTab = 'overview' }) => {
    const { user, logout, isLoading: authLoading } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState(initialTab);
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCarForBooking, setSelectedCarForBooking] = useState(null);

    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/login');
        }
    }, [user, authLoading, navigate]);

    useEffect(() => {
        const fetchWishlist = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/users/wishlist');
                setWishlist(response.data);
            } catch (error) {
                console.error('Failed to fetch wishlist', error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchWishlist();
        }
    }, [user]);

    const removeFromWishlist = async (carId) => {
        try {
            await axios.post('http://localhost:5000/api/users/wishlist', { carId });
            setWishlist(wishlist.filter(item => item._id !== carId));
        } catch (error) {
            console.error('Failed to remove from wishlist', error);
        }
    };

    const handleBookingSuccess = (updatedCar) => {
        setWishlist(wishlist.map(c => c._id === updatedCar._id ? updatedCar : c));
    };

    const handleCancelBooking = async (carId) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        try {
            const response = await axios.post(`http://localhost:5000/api/cars/${carId}/cancel-booking`);
            setWishlist(wishlist.map(c => c._id === carId ? response.data.car : c));
        } catch (error) {
            console.error('Failed to cancel booking', error);
            alert(error.response?.data?.message || 'Failed to cancel booking');
        }
    };

    if (authLoading || loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">Loading...</div>;

    const TabButton = ({ id, label, icon: Icon }) => (
        <button
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all w-full text-left font-medium ${activeTab === id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
        >
            <Icon className="w-5 h-5" />
            {label}
        </button>
    );

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
            <Navbar />
            <div className="flex-1 flex pt-20">
                {/* Sidebar */}
                <div className="w-64 bg-[#111] border-r border-white/5 p-6 hidden md:flex flex-col fixed h-full top-20 bottom-0 overflow-y-auto">
                    <div className="flex items-center gap-3 mb-8 px-2">
                        <BackButton className="!p-0 !bg-transparent hover:!text-blue-500 mr-2" />
                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500 font-bold text-lg">
                            {user?.name?.[0]}
                        </div>
                        <div>
                            <div className="font-bold text-white truncate max-w-[120px]">{user?.name}</div>
                            <div className="text-xs text-gray-400">Buyer Account</div>
                        </div>
                    </div>

                    <div className="space-y-2 flex-1">
                        <TabButton id="overview" label="Overview" icon={LayoutDashboard} />
                        <TabButton id="wishlist" label="My Wishlist" icon={Heart} />

                        <TabButton id="settings" label="Settings" icon={Settings} />
                    </div>

                    <button
                        onClick={() => {
                            logout();
                            navigate('/');
                        }}
                        className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-500 transition-all font-medium"
                    >
                        <LogOut className="w-5 h-5" />
                        Sign Out
                    </button>
                </div>

                {/* Main Content */}
                <div className="flex-1 md:ml-64 p-4 md:p-8 overflow-y-auto">
                    <div className="md:hidden mb-6">
                        <BackButton />
                    </div>
                    <div className="max-w-6xl mx-auto">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                            >
                                {activeTab === 'overview' && (
                                    <div className="space-y-8">
                                        <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border border-white/10 rounded-3xl p-8 relative overflow-hidden">
                                            <div className="relative z-10">
                                                <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user?.name}!</h1>
                                                <p className="text-gray-400 mb-6 max-w-lg">
                                                    Ready to find your next dream car? Browse thousands of verified listings or check your wishlist.
                                                </p>
                                                <button
                                                    onClick={() => navigate('/search')}
                                                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
                                                >
                                                    <Search className="w-5 h-5" />
                                                    Browse Cars
                                                </button>
                                            </div>
                                            <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
                                                <Search className="w-64 h-64 text-white" />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {/* Quick Stats or recent activity could go here */}
                                            <div className="bg-[#111] p-6 rounded-2xl border border-white/5">
                                                <div className="flex items-center gap-4 mb-4">
                                                    <div className="p-3 bg-pink-500/20 text-pink-500 rounded-xl">
                                                        <Heart className="w-6 h-6" />
                                                    </div>
                                                    <h3 className="text-lg font-medium text-gray-400">Saved Cars</h3>
                                                </div>
                                                <div className="text-3xl font-bold text-white">{wishlist.length}</div>
                                                <button
                                                    onClick={() => setActiveTab('wishlist')}
                                                    className="text-blue-500 text-sm mt-2 hover:underline flex items-center"
                                                >
                                                    View Wishlist <ChevronRight className="w-4 h-4" />
                                                </button>
                                            </div>


                                        </div>
                                    </div>
                                )}

                                {activeTab === 'wishlist' && (
                                    <div>
                                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                                            <Heart className="w-6 h-6 text-pink-500" />
                                            My Wishlist
                                        </h2>
                                        {wishlist.length === 0 ? (
                                            <div className="text-center py-20 bg-[#111] rounded-2xl border border-white/5">
                                                <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                                                <p className="text-gray-400 text-lg mb-4">Your wishlist is empty.</p>
                                                <button
                                                    onClick={() => navigate('/search')}
                                                    className="text-blue-500 hover:text-blue-400 font-medium"
                                                >
                                                    Start browsing cars &rarr;
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                                {wishlist.map((car) => (
                                                    <div key={car._id} className="bg-[#111] rounded-2xl overflow-hidden border border-white/5 group hover:border-blue-500/30 transition-all flex flex-col">
                                                        <div className="relative aspect-[4/3] overflow-hidden bg-gray-900">
                                                            {car.images?.[0] ? (
                                                                <img
                                                                    src={car.images[0]}
                                                                    alt={`${car.basicInfo.brand} ${car.basicInfo.model}`}
                                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                                    onError={(e) => {
                                                                        e.target.onerror = null;
                                                                        e.target.src = "https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?auto=format&fit=crop&w=800&q=80";
                                                                    }}
                                                                />
                                                            ) : (
                                                                <div className="w-full h-full flex items-center justify-center text-gray-600">No Image</div>
                                                            )}
                                                            <div className="absolute top-3 right-3">
                                                                <button
                                                                    onClick={() => removeFromWishlist(car._id)}
                                                                    className="p-2 rounded-full bg-black/60 text-white hover:bg-black/80 hover:text-pink-500 transition-colors backdrop-blur-md"
                                                                    title="Remove from Wishlist"
                                                                >
                                                                    <Heart className="w-4 h-4 fill-pink-500 text-pink-500" />
                                                                </button>
                                                            </div>

                                                            {/* Status Badge */}
                                                            {car.bookingStatus !== 'Available' && (
                                                                <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg">
                                                                    {car.bookingStatus}
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="p-5 flex-1 flex flex-col">
                                                            <div className="flex justify-between items-start mb-2">
                                                                <h3 className="text-lg font-semibold text-white truncate flex-1">
                                                                    {car.basicInfo.year} {car.basicInfo.brand} {car.basicInfo.model}
                                                                </h3>
                                                            </div>
                                                            <div className="text-2xl font-bold text-blue-400 mb-4">
                                                                ${(car.price / 100000).toFixed(2)} Lakh
                                                            </div>
                                                            <div className="flex items-center justify-between text-sm text-gray-400 border-t border-white/5 pt-4 mb-4">
                                                                <div className="flex items-center gap-1.5">
                                                                    <Gauge className="w-4 h-4 text-gray-500" />
                                                                    <span>{car.specs.mileage.toLocaleString()} km</span>
                                                                </div>
                                                                <div className="flex items-center gap-1.5">
                                                                    <Fuel className="w-4 h-4 text-gray-500" />
                                                                    <span>{car.specs.fuelType}</span>
                                                                </div>
                                                            </div>

                                                            {car.reservedBy === user._id && car.bookingStatus === 'Booked' ? (
                                                                <button
                                                                    onClick={() => handleCancelBooking(car._id)}
                                                                    className="w-full py-2.5 rounded-xl font-semibold transition-all shadow-lg mt-auto bg-red-600 hover:bg-red-700 text-white shadow-red-600/20"
                                                                >
                                                                    Cancel Booking
                                                                </button>
                                                            ) : (
                                                                <button
                                                                    onClick={() => setSelectedCarForBooking(car)}
                                                                    disabled={car.bookingStatus !== 'Available'}
                                                                    className={`w-full py-2.5 rounded-xl font-semibold transition-all shadow-lg mt-auto ${car.bookingStatus === 'Available'
                                                                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20'
                                                                        : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                                                                        }`}
                                                                >
                                                                    {car.bookingStatus === 'Available' ? 'Book Now' : car.bookingStatus}
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}



                                {activeTab === 'settings' && (
                                    <div className="max-w-2xl">
                                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                                            <Settings className="w-6 h-6 text-gray-400" />
                                            Account Settings
                                        </h2>
                                        <div className="bg-[#111] rounded-2xl border border-white/5 p-8 space-y-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                                                <input
                                                    type="text"
                                                    value={user?.name || ''}
                                                    readOnly
                                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-gray-500 cursor-not-allowed"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-400 mb-1">Email Address</label>
                                                <input
                                                    type="email"
                                                    value={user?.email || ''}
                                                    readOnly
                                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-gray-500 cursor-not-allowed"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-400 mb-1">Phone Number</label>
                                                <input
                                                    type="tel"
                                                    value={user?.phone || ''}
                                                    readOnly
                                                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-gray-500 cursor-not-allowed"
                                                />
                                            </div>
                                            <div className="pt-4 border-t border-white/5">
                                                <p className="text-sm text-gray-500">
                                                    To update your profile information, please contact support or check back later for self-service updates.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <BookingModal
                isOpen={!!selectedCarForBooking}
                car={selectedCarForBooking || {}}
                onClose={() => setSelectedCarForBooking(null)}
                onSuccess={handleBookingSuccess}
            />

            <Footer />
        </div>
    );
};

export default BuyerDashboardPage;
