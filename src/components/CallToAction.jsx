import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const CallToAction = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-600">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-700 to-blue-900"></div>
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)', backgroundSize: '24px 24px', opacity: 0.3 }}></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                        Ready to Sell Your Car?
                    </h2>
                    <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                        Get an instant offer and sell your car in minutes. No hassle, no paperwork, just a fair price.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl text-lg hover:bg-gray-100 transition-colors shadow-xl flex items-center justify-center gap-2">
                            List Your Car Now
                        </button>
                        <button className="px-8 py-4 bg-blue-800 text-white font-bold rounded-xl text-lg hover:bg-blue-700 transition-colors border border-blue-400/30 flex items-center justify-center gap-2">
                            Get Instant Offer <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CallToAction;
