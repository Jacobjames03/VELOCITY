import { ShieldCheck, Zap, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const ValueProps = () => {
    const features = [
        {
            icon: <Award className="w-8 h-8 text-blue-400" />,
            title: 'Verified Listings',
            description: 'Every vehicle undergoes a rigorous 150-point inspection before listing.'
        },
        {
            icon: <ShieldCheck className="w-8 h-8 text-blue-400" />,
            title: 'Secure Transactions',
            description: 'We handle the paperwork and payments so you can buy with confidence.'
        },
        {
            icon: <Zap className="w-8 h-8 text-blue-400" />,
            title: 'Fast Uploads',
            description: 'List your car in under 5 minutes with our AI-powered listing tool.'
        }
    ];

    return (
        <section className="py-20 bg-[#0f0f10] border-y border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose Velocity?</h2>
                    <p className="text-gray-400">We are redefining the way you buy and sell cars online with transparency and trust.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="p-8 rounded-2xl bg-[#0a0a0a] border border-white/5 hover:border-blue-500/20 transition-colors"
                        >
                            <div className="w-14 h-14 bg-blue-900/20 rounded-xl flex items-center justify-center mb-6">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ValueProps;
