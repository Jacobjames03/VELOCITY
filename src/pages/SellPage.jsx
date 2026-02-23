import Navbar from '../components/Navbar';
import SellForm from '../components/Sell/SellForm';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import BackButton from '../components/BackButton';


const SellPage = () => {
    const { user, isLoading } = useAuth();

    if (isLoading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">Loading...</div>;

    // Protect route
    if (!user) return <Navigate to="/login" />;

    return (
        <div className="min-h-screen bg-[#0a0a0a]">
            <Navbar />
            <div className="pt-24 pb-20 px-4">
                <div className="max-w-7xl mx-auto mb-8 px-4">
                    <BackButton />
                </div>
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-10">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Sell Your <span className="text-blue-500">Car</span>
                        </h1>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Get the best value for your vehicle. List it on Velocity in 3 simple steps.
                        </p>


                    </div>

                    <SellForm />
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default SellPage;
