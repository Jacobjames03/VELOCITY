import { useState } from 'react';
import { X, CreditCard, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const BookingModal = ({ car, isOpen, onClose, onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState('payment'); // payment, processing, success, error
    const [cardDetails, setCardDetails] = useState({
        number: '',
        expiry: '',
        cvc: '',
        name: ''
    });
    const [error, setError] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCardDetails(prev => ({ ...prev, [name]: value }));
    };

    const handlePay = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Simulate processing delay
        setStep('processing');

        try {
            // Artificial delay for "Processing Payment..."
            await new Promise(resolve => setTimeout(resolve, 2000));

            const response = await axios.post(`http://localhost:5000/api/cars/${car._id}/book`);

            setStep('success');
            setTimeout(() => {
                onSuccess(response.data.car);
                onClose();
                setStep('payment'); // Reset for next time
            }, 2000);

        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Payment failed. Please try again.');
            setStep('error');
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                />

                {/* Modal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative bg-[#111] border border-white/10 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
                >
                    {/* Header */}
                    <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
                        <h3 className="text-xl font-bold text-white">Reserve Vehicle</h3>
                        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="p-6">
                        {step === 'payment' || step === 'error' ? (
                            <form onSubmit={handlePay} className="space-y-6">
                                <div className="flex items-start gap-4 p-4 bg-blue-500/10 rounded-xl border border-blue-500/20">
                                    <div className="w-20 h-14 bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                                        {car.images?.[0] && <img src={car.images[0]} className="w-full h-full object-cover" alt="" />}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-sm">{car.basicInfo.year} {car.basicInfo.brand} {car.basicInfo.model}</h4>
                                        <p className="text-blue-400 font-bold mt-1">Token Amount: ₹ 5,000</p>
                                    </div>
                                </div>

                                {step === 'error' && (
                                    <div className="p-3 bg-red-500/20 border border-red-500/30 text-red-500 rounded-lg text-sm flex items-center gap-2">
                                        <AlertCircle className="w-4 h-4" /> {error}
                                    </div>
                                )}

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase">Card Number (Dummy)</label>
                                        <div className="relative">
                                            <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                            <input
                                                type="text"
                                                name="number"
                                                placeholder="4242 4242 4242 4242"
                                                className="w-full bg-black/20 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                                required
                                                value={cardDetails.number}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase">Expiry</label>
                                            <input
                                                type="text"
                                                name="expiry"
                                                placeholder="MM/YY"
                                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                                required
                                                value={cardDetails.expiry}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase">CVC</label>
                                            <input
                                                type="text"
                                                name="cvc"
                                                placeholder="123"
                                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                                required
                                                value={cardDetails.cvc}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase">Cardholder Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="John Doe"
                                            className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                                            required
                                            value={cardDetails.name}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-600/25"
                                >
                                    Pay ₹ 5,000 Token
                                </button>
                            </form>
                        ) : step === 'processing' ? (
                            <div className="py-10 text-center space-y-4">
                                <div className="relative w-20 h-20 mx-auto">
                                    <div className="absolute inset-0 border-4 border-blue-500/30 rounded-full"></div>
                                    <div className="absolute inset-0 border-4 border-t-blue-500 rounded-full animate-spin"></div>
                                </div>
                                <h4 className="text-xl font-bold text-white">Processing Payment...</h4>
                                <p className="text-gray-400 text-sm">Please do not close this window.</p>
                            </div>
                        ) : (
                            <div className="py-10 text-center space-y-4">
                                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-green-500/20">
                                    <CheckCircle className="w-10 h-10 text-white" />
                                </div>
                                <h4 className="text-2xl font-bold text-white">Success!</h4>
                                <p className="text-gray-400">Your token has been paid. The car is now reserved for you.</p>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default BookingModal;
