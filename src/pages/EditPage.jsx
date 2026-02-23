import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SellForm from '../components/Sell/SellForm';
import { useAuth } from '../context/AuthContext';
import BackButton from '../components/BackButton';

const EditPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, isLoading: authLoading } = useAuth();
    const [car, setCar] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/login');
        }
    }, [user, authLoading, navigate]);

    useEffect(() => {
        const fetchCar = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/cars/${id}`);
                // Verify ownership (optional but good practice, though backend should handle it)
                if (response.data.seller._id !== user._id && response.data.seller !== user._id) {
                    setError("You don't have permission to edit this listing.");
                } else {
                    setCar(response.data);
                }
            } catch (err) {
                console.error(err);
                setError('Failed to fetch car details.');
            } finally {
                setLoading(false);
            }
        };

        if (user && id) {
            fetchCar();
        }
    }, [id, user]);

    if (authLoading || loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">Loading...</div>;

    if (error) return (
        <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
            <Navbar />
            <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-red-500 text-2xl font-bold mb-4">Error</h2>
                    <p className="text-gray-400 mb-6">{error}</p>
                    <button onClick={() => navigate('/my-listings')} className="text-blue-500 hover:text-white">Back to My Listings</button>
                </div>
            </div>
            <Footer />
        </div>
    );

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
                            Edit Your <span className="text-blue-500">Listing</span>
                        </h1>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Update details, price, or specifications of your vehicle.
                        </p>
                    </div>

                    {car && <SellForm initialData={car} isEdit={true} />}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default EditPage;
