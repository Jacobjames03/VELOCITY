import { useNavigate } from 'react-router-dom';
import { Car, Truck, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const categories = [
    { name: 'Sedan', icon: Car, color: 'bg-blue-500' },
    { name: 'SUV', icon: Truck, color: 'bg-green-500' }, // Using Truck as placeholder for SUV 
    { name: 'Hatchback', icon: Car, color: 'bg-yellow-500' },
    { name: 'Coupe', icon: Car, color: 'bg-red-500' },
    { name: 'Convertible', icon: Car, color: 'bg-purple-500' },
    { name: 'Truck', icon: Truck, color: 'bg-orange-500' },
    { name: 'Luxury', icon: Car, color: 'bg-indigo-500' },
    { name: 'Electric', icon: Car, color: 'bg-teal-500' },
];

const CategoryBrowser = ({ hideHeader = false }) => {
    const navigate = useNavigate();

    const handleCategoryClick = (category) => {
        navigate(`/browse?category=${category}`);
    };

    return (
        <section className={`bg-[#0a0a0a] ${hideHeader ? 'py-4' : 'py-20'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {!hideHeader && (
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Browse by <span className="text-blue-500">Category</span>
                        </h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Find the perfect vehicle type for your lifestyle.
                        </p>
                    </div>
                )}

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                    {categories.map((cat) => (
                        <motion.div
                            whileHover={{ scale: 1.05, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            key={cat.name}
                            onClick={() => handleCategoryClick(cat.name)}
                            className="bg-[#111] border border-white/5 hover:border-blue-500/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 cursor-pointer transition-colors group shadow-lg hover:shadow-blue-500/10"
                        >
                            <div className={`w-12 h-12 rounded-full ${cat.color}/20 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                <cat.icon className={`w-6 h-6 ${cat.color.replace('bg-', 'text-')}`} />
                            </div>
                            <span className="text-white font-medium text-sm group-hover:text-blue-400 transition-colors">
                                {cat.name}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategoryBrowser;
