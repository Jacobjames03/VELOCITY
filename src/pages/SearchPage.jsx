import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Heart, Fuel, Gauge, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import BackButton from '../components/BackButton';
import CategoryBrowser from '../components/CategoryBrowser';


const SearchPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { user, toggleWishlist } = useAuth();

    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);

    const brandQuery = searchParams.get('brand') || '';
    const modelQuery = searchParams.get('model') || '';
    const yearQuery = searchParams.get('year') || '';
    const searchQuery = searchParams.get('search') || '';
    const categoryQuery = searchParams.get('category') || '';


    useEffect(() => {
        const fetchCars = async () => {
            setLoading(true);
            try {
                // Construct query string
                const params = new URLSearchParams();
                if (brandQuery) params.append('brand', brandQuery);
                if (modelQuery) params.append('model', modelQuery);
                if (yearQuery) params.append('year', yearQuery);
                if (searchQuery) params.append('search', searchQuery);
                if (categoryQuery) params.append('category', categoryQuery);

                const response = await axios.get(`http://localhost:5000/api/cars?${params.toString()}`);
                setCars(response.data);
            } catch (error) {
                console.error("Failed to search cars", error);
                // Optional: setCars([]) or handle error state better
            } finally {
                setLoading(false);
            }
        };

        fetchCars();
    }, [brandQuery, modelQuery, yearQuery, searchQuery, categoryQuery]);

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

    return (
        <div className="min-h-screen bg-[#0a0a0a]">
            <Navbar />
            <div className="pt-24 pb-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-8">
                        <BackButton />
                    </div>
                    <div className="mb-10">
                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                            Search Results
                        </h1>
                        <p className="text-gray-400">
                            {loading ? 'Searching...' : `Found ${cars.length} results${searchQuery ? ` for "${searchQuery}"` : ''}${categoryQuery ? ` for ${categoryQuery}s` : ''}${brandQuery ? ` in ${brandQuery}` : ''}${modelQuery ? ` ${modelQuery}` : ''}`}
                        </p>
                    </div>

                    <div className="mb-8 w-full -mx-4 sm:mx-0">
                        <CategoryBrowser hideHeader={true} />
                    </div>

                    {loading ? (
                        <div className="text-center text-white py-20">Loading...</div>
                    ) : cars.length === 0 ? (
                        <div className="text-center py-20 bg-[#111] rounded-2xl border border-white/5">
                            <p className="text-gray-400 text-lg mb-4">No cars found matching your search.</p>
                            <button
                                onClick={() => navigate('/')}
                                className="text-blue-500 hover:text-blue-400 font-medium"
                            >
                                Browse all cars &rarr;
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {cars.map((car, index) => (
                                <motion.div
                                    key={car._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="group bg-[#111] rounded-2xl overflow-hidden border border-white/5 hover:border-blue-500/30 transition-all hover:shadow-xl hover:shadow-blue-500/10 flex flex-col"
                                >
                                    <div
                                        onClick={() => navigate(`/cars/${car._id}`)}
                                        className="relative aspect-[4/3] overflow-hidden bg-gray-900 cursor-pointer"
                                    >
                                        {car.images?.[0] ? (
                                            <img
                                                src={car.images[0]}
                                                alt={`${car.basicInfo.brand} ${car.basicInfo.model}`}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = "https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?auto=format&fit=crop&w=800&q=80"; // Fallback
                                                }}
                                                referrerPolicy="no-referrer"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-gray-600">No Image</div>
                                        )}

                                        <button
                                            onClick={() => handleWishlistClick(car._id)}
                                            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors ${isWishlisted(car._id)
                                                ? 'bg-red-500 text-white hover:bg-red-600'
                                                : 'bg-black/40 text-white hover:bg-blue-600'
                                                }`}
                                        >
                                            <Heart className={`w-5 h-5 ${isWishlisted(car._id) ? 'fill-current' : ''}`} />
                                        </button>

                                        {/* Status Badge */}
                                        {car.bookingStatus !== 'Available' && (
                                            <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg">
                                                {car.bookingStatus}
                                            </div>
                                        )}
                                    </div>

                                    <div className="p-5 flex-1 flex flex-col">
                                        <h3
                                            onClick={() => navigate(`/cars/${car._id}`)}
                                            className="text-lg font-semibold text-white mb-1 truncate cursor-pointer hover:text-blue-500 transition-colors"
                                        >
                                            {car.basicInfo.year} {car.basicInfo.brand} {car.basicInfo.model}
                                        </h3>
                                        <div className="text-2xl font-bold text-blue-400 mb-4">
                                            ₹{(car.price / 100000).toFixed(2)} Lakh
                                        </div>

                                        <div className="flex items-center justify-between text-sm text-gray-400 border-t border-white/5 pt-4 mb-4">
                                            <div className="flex items-center gap-1.5">
                                                <Gauge className="w-4 h-4 text-gray-500" />
                                                <span>{car.specs.mileage} km</span>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Fuel className="w-4 h-4 text-gray-500" />
                                                <span>{car.specs.fuelType}</span>
                                            </div>
                                        </div>

                                        <motion.button
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => navigate(`/cars/${car._id}`)}
                                            className="w-full py-2.5 rounded-xl font-semibold bg-white/10 hover:bg-white/20 text-white transition-all border border-white/5 hover:border-white/10"
                                        >
                                            View Details
                                        </motion.button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>



            <Footer />
        </div>
    );
};

export default SearchPage;
