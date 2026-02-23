import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Gauge, Fuel, Settings, User, Phone, ArrowLeft, Mail, MessageCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import BookingModal from '../components/BookingModal';
import BackButton from '../components/BackButton';


const CarDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [car, setCar] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [activeImage, setActiveImage] = useState(0);
    const [bookingModalOpen, setBookingModalOpen] = useState(false);

    const handleBookingSuccess = (updatedCar) => {
        setCar(updatedCar);
        // Optionally show a success toast or notification here
    };

    const handleCancelBooking = async () => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        try {
            const response = await axios.post(`http://localhost:5000/api/cars/${car._id}/cancel-booking`);
            setCar(response.data.car);
        } catch (error) {
            console.error('Failed to cancel booking', error);
            alert(error.response?.data?.message || 'Failed to cancel booking');
        }
    };



    useEffect(() => {
        let isMounted = true;
        let isFetching = true;

        const fetchCar = async () => {
            console.log('Fetching car details for ID:', id);
            try {
                const response = await axios.get(`http://localhost:5000/api/cars/${id}`);
                console.log('Fetch success:', response.data);
                if (isMounted) setCar(response.data);
            } catch (err) {
                console.error('Fetch error:', err);
                if (isMounted) setError('Failed to fetch car details.');
            } finally {
                console.log('Fetch finished, setting loading false');
                isFetching = false;
                if (isMounted) setLoading(false);
            }
        };

        if (id) {
            fetchCar();
        } else {
            console.error('No ID found in params');
            isFetching = false;
            setLoading(false);
        }

        // Failsafe timeout in case fetch hangs
        const timer = setTimeout(() => {
            if (isMounted && isFetching) {
                console.warn('Fetch timed out, forcing loading false');
                setLoading(false);
                setError('Request timed out. Please check server connection.');
            }
        }, 5000);

        return () => {
            isMounted = false;
            clearTimeout(timer);
        };
    }, [id]);

    if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">Loading...</div>;

    if (error || !car) return (
        <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
            <Navbar />
            <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-red-500 text-2xl font-bold mb-4">Error</h2>
                    <p className="text-gray-400 mb-6">{error || 'Car not found'}</p>
                    <button onClick={() => navigate('/browse')} className="text-blue-500 hover:text-white">Back to Browse</button>
                </div>
            </div>
            <Footer />
        </div>
    );

    return (
        <div className="min-h-screen bg-[#0a0a0a]">
            {/* Message Modal */}
            <BookingModal
                car={car}
                isOpen={bookingModalOpen}
                onClose={() => setBookingModalOpen(false)}
                onSuccess={handleBookingSuccess}
            />


            <Navbar />
            <div className="pt-24 pb-20 px-4">
                <div className="max-w-7xl mx-auto mb-6">
                    <BackButton />
                </div>
                <div className="max-w-7xl mx-auto">
                    {/* Back Button */}
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" /> Back
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Left Column: Images */}
                        <div className="space-y-4">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="aspect-[4/3] bg-gray-900 rounded-2xl overflow-hidden border border-white/10"
                            >
                                <img
                                    src={car.images[activeImage] || "https://images.unsplash.com/photo-1533473359331-0135ef1bcfb0?auto=format&fit=crop&w=800&q=80"}
                                    alt={car.basicInfo.model}
                                    className="w-full h-full object-cover"
                                />
                            </motion.div>

                            {/* Thumbnails */}
                            {car.images.length > 1 && (
                                <div className="flex gap-4 overflow-x-auto pb-2">
                                    {car.images.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setActiveImage(idx)}
                                            className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-blue-500 opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                                                }`}
                                        >
                                            <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Right Column: Details */}
                        <div>
                            <div className="mb-2">
                                <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 text-sm font-semibold rounded-full mb-4">
                                    {car.basicInfo?.year} Model
                                </span>
                                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                                    {car.basicInfo?.brand} {car.basicInfo?.model}
                                </h1>
                                <p className="text-xl text-gray-400">{car.basicInfo?.trim}</p>
                            </div>

                            <div className="text-4xl font-bold text-blue-500 mb-8">
                                ${car.price?.toLocaleString()}
                            </div>

                            {/* Book Now Button - Visible to all */}
                            {user && car.reservedBy === user._id && car.bookingStatus === 'Booked' ? (
                                <button
                                    onClick={handleCancelBooking}
                                    className="w-full py-4 rounded-xl font-bold text-lg mb-8 transition-all shadow-lg flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white shadow-red-600/20"
                                >
                                    Cancel Booking
                                </button>
                            ) : (
                                <button
                                    onClick={() => user ? setBookingModalOpen(true) : navigate('/login')}
                                    disabled={car.bookingStatus !== 'Available'}
                                    className={`w-full py-4 rounded-xl font-bold text-lg mb-8 transition-all shadow-lg flex items-center justify-center gap-2 ${car.bookingStatus === 'Available'
                                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20'
                                        : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                                        }`}
                                >
                                    {car.bookingStatus === 'Available' ? 'Book Now - Pay Token' : (car.bookingStatus === 'Booked' ? 'Reserved' : 'Sold')}
                                </button>
                            )}

                            {/* Specs Grid */}
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="bg-[#111] p-4 rounded-xl border border-white/5 flex items-center gap-3">
                                    <Gauge className="w-6 h-6 text-gray-500" />
                                    <div>
                                        <p className="text-sm text-gray-400">Mileage</p>
                                        <p className="text-white font-semibold">{car.specs?.mileage?.toLocaleString()} km</p>
                                    </div>
                                </div>
                                <div className="bg-[#111] p-4 rounded-xl border border-white/5 flex items-center gap-3">
                                    <Fuel className="w-6 h-6 text-gray-500" />
                                    <div>
                                        <p className="text-sm text-gray-400">Fuel Type</p>
                                        <p className="text-white font-semibold">{car.specs?.fuelType}</p>
                                    </div>
                                </div>
                                <div className="bg-[#111] p-4 rounded-xl border border-white/5 flex items-center gap-3">
                                    <Settings className="w-6 h-6 text-gray-500" />
                                    <div>
                                        <p className="text-sm text-gray-400">Transmission</p>
                                        <p className="text-white font-semibold">{car.specs?.transmission}</p>
                                    </div>
                                </div>
                                <div className="bg-[#111] p-4 rounded-xl border border-white/5 flex items-center gap-3">
                                    <MapPin className="w-6 h-6 text-gray-500" />
                                    <div>
                                        <p className="text-sm text-gray-400">Body Type</p>
                                        <p className="text-white font-semibold">{car.basicInfo?.bodyType}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-white mb-4">Description</h3>
                                <p className="text-gray-400 leading-relaxed whitespace-pre-line">
                                    {car.description}
                                </p>
                            </div>

                            {/* Contact Section */}
                            <div className="bg-[#111] p-6 rounded-2xl border border-white/10 mt-8">
                                <a
                                    href="https://wa.me/918589974275"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-green-500/20"
                                >
                                    <MessageCircle className="w-5 h-5" /> Chat on WhatsApp (8589974275)
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default CarDetailsPage;
