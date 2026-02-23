import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Step1BasicInfo from './Step1BasicInfo';
import Step2Specs from './Step2Specs';
import Step3Photos from './Step3Photos';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const SellForm = ({ initialData, isEdit }) => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState('');

    // Initial State
    const [formData, setFormData] = useState(initialData ? {
        brand: initialData.basicInfo.brand,
        model: initialData.basicInfo.model,
        year: initialData.basicInfo.year,
        trim: initialData.basicInfo.trim || '',
        bodyType: initialData.basicInfo.bodyType,
        contactNumber: initialData.contactNumber || '',
        mileage: initialData.specs.mileage,
        fuelType: initialData.specs.fuelType,
        transmission: initialData.specs.transmission,
        engineSize: initialData.specs.engineSize || '',
        price: initialData.price,
        description: initialData.description,
        images: initialData.images.length > 0 ? initialData.images : [''],
    } : {
        // Basic Info
        brand: '',
        model: '',
        year: new Date().getFullYear(),
        trim: '',
        bodyType: '',
        contactNumber: '',

        // Specs
        mileage: '',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        engineSize: '',
        price: '',

        // Photos & Desc
        description: '',
        images: [''], // Array of URL strings
    });

    const updateFields = (fields) => {
        setFormData(prev => ({ ...prev, ...fields }));
    };

    const nextStep = () => {
        // Simple validation could go here
        setStep(prev => prev + 1);
        window.scrollTo(0, 0);
    };

    const prevStep = () => setStep(prev => prev - 1);

    const handleSubmit = async () => {
        setIsSubmitting(true);
        setError('');

        // Debugging: Check if contactNumber is present
        if (!formData.contactNumber) {
            setError("Critical Error: Contact Number is missing from form data. Please go back to Step 1.");
            setIsSubmitting(false);
            return;
        }

        try {
            // Transform data to match backend schema strictly if needed
            const payload = {
                basicInfo: {
                    brand: formData.brand,
                    model: formData.model,
                    year: Number(formData.year),
                    trim: formData.trim,
                    bodyType: formData.bodyType
                },
                specs: {
                    mileage: Number(formData.mileage),
                    fuelType: formData.fuelType,
                    transmission: formData.transmission,
                    engineSize: formData.engineSize
                },
                price: Number(formData.price),
                contactNumber: formData.contactNumber,
                images: formData.images.filter(url => url.trim() !== ''),
                description: formData.description
            };

            if (isEdit && initialData._id) {
                await axios.put(`http://localhost:5000/api/cars/${initialData._id}`, payload);
            } else {
                await axios.post('http://localhost:5000/api/cars', payload);
            }

            // Success Logic
            setIsSuccess(true);
            setTimeout(() => {
                navigate(isEdit ? '/my-listings' : '/dashboard');
            }, 2000);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || "Failed to create listing. Please try again.");
            setIsSubmitting(false);
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1: return <Step1BasicInfo data={formData} update={updateFields} next={nextStep} />;
            case 2: return <Step2Specs data={formData} update={updateFields} next={nextStep} back={prevStep} />;
            case 3: return <Step3Photos data={formData} update={updateFields} submit={handleSubmit} back={prevStep} isSubmitting={isSubmitting} error={error} />;
            default: return null;
        }
    };

    return (
        <div className="bg-[#111] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl overflow-hidden relative">
            {/* Progress Bar */}
            <div className="flex justify-between mb-8 relative">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 z-0"></div>
                <div
                    className="absolute top-1/2 left-0 h-1 bg-blue-600 -translate-y-1/2 z-0 transition-all duration-500"
                    style={{ width: `${((step - 1) / 2) * 100}%` }}
                ></div>

                {[1, 2, 3].map(num => (
                    <div key={num} className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${step >= num ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' : 'bg-[#1a1a1a] text-gray-500 border border-white/10'
                        }`}>
                        {step > num ? <CheckCircle className="w-6 h-6" /> : num}
                    </div>
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    {renderStep()}
                </motion.div>
            </AnimatePresence>
            <AnimatePresence>
                {isSuccess && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 bg-[#111] flex flex-col items-center justify-center p-6 text-center"
                    >
                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.1, type: "spring" }}
                            className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/20"
                        >
                            <CheckCircle className="w-10 h-10 text-white" />
                        </motion.div>
                        <h2 className="text-3xl font-bold text-white mb-2">Success!</h2>
                        <p className="text-gray-400">
                            {isEdit ? 'Your listing has been updated successfully.' : 'Your car has been listed successfully.'}
                        </p>
                        <p className="text-sm text-gray-500 mt-8">Redirecting...</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SellForm;
