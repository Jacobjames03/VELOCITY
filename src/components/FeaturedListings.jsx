import { useState, useEffect } from 'react';
import { Heart, Fuel, Gauge, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const FeaturedListings = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user, toggleWishlist } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/cars');
                setCars(response.data);
            } catch (error) {
                console.error("Failed to fetch cars", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCars();
    }, []);

    const handleWishlistClick = async (carId) => {
        if (!user) {
            navigate('/login');
            return;
        }
        await toggleWishlist(carId);
    };

    const isWishlisted = (carId) => {
        return user?.wishlist?.includes(carId);
    };

    if (loading) return <div className="py-24 bg-[#0a0a0a] text-center text-white">Loading vehicles...</div>;

    return (
        <section className="py-24 bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Featured Listings</h2>
                        <p className="text-gray-400">Hand-picked vehicles for you</p>
                    </div>
                    <button onClick={() => navigate('/search')} className="hidden md:flex items-center gap-2 text-blue-500 hover:text-blue-400 font-medium transition-colors group">
                        View All Cars <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {cars.slice(0, 8).map((car, index) => (
                        <motion.div
                            key={car._id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group bg-[#111] rounded-2xl overflow-hidden border border-white/5 hover:border-blue-500/30 transition-all hover:shadow-xl hover:shadow-blue-500/10"
                        >
                            {/* Image Container */}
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
                                        referrerPolicy="no-referrer"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-600">No Image</div>
                                )}

                                <motion.button
                                    whileTap={{ scale: 0.8 }}
                                    onClick={() => handleWishlistClick(car._id)}
                                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors ${isWishlisted(car._id)
                                        ? 'bg-red-500 text-white hover:bg-red-600'
                                        : 'bg-black/40 text-white hover:bg-blue-600'
                                        }`}
                                >
                                    <Heart className={`w-5 h-5 ${isWishlisted(car._id) ? 'fill-current' : ''}`} />
                                </motion.button>

                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6 pointer-events-none">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => navigate(`/cars/${car._id}`)}
                                        className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 pointer-events-auto shadow-lg"
                                    >
                                        View Details
                                    </motion.button>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-5">
                                <h3 className="text-lg font-semibold text-white mb-1 truncate">
                                    {car.basicInfo.year} {car.basicInfo.brand} {car.basicInfo.model}
                                </h3>
                                <div className="text-2xl font-bold text-blue-400 mb-4">
                                    ₹{(car.price / 100000).toFixed(2)} Lakh
                                </div>

                                <div className="flex items-center justify-between text-sm text-gray-400 border-t border-white/5 pt-4">
                                    <div className="flex items-center gap-1.5">
                                        <Gauge className="w-4 h-4 text-gray-500" />
                                        <span>{car.specs.mileage} km</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Fuel className="w-4 h-4 text-gray-500" />
                                        <span>{car.specs.fuelType}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <a href="#" className="inline-flex items-center gap-2 text-blue-500 font-medium">
                        View All Cars <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </section>
    );
};
export default FeaturedListings;
