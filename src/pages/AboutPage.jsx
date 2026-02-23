import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Trophy, Target, ArrowRight, Car } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackButton from '../components/BackButton';

const AboutPage = () => {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    const stats = [
        { label: "Active Users", value: "50K+" },
        { label: "Cars Sold", value: "12K+" },
        { label: "Trusted Dealers", value: "500+" },
        { label: "Customer Rating", value: "4.9/5" }
    ];

    const values = [
        {
            icon: Shield,
            title: "Trust & Security",
            description: "We prioritize your safety with verified listings and secure transaction processes."
        },
        {
            icon: Users,
            title: "Community First",
            description: "Building a vibrant community of car enthusiasts and trusted sellers."
        },
        {
            icon: Trophy,
            title: "Excellence",
            description: "Setting the highest standards in the pre-owned vehicle marketplace."
        }
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white">
            <Navbar />

            <main className="pt-24 pb-20">
                {/* Back Button */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
                    <BackButton />
                </div>

                {/* Hero Section */}
                <section className="relative overflow-hidden mb-24 px-4">
                    <div className="max-w-7xl mx-auto">
                        <motion.div
                            className="text-center max-w-4xl mx-auto"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-gray-400 bg-clip-text text-transparent">
                                Driving the Future of <br />
                                <span className="text-blue-500">Automotive Trading</span>
                            </h1>
                            <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto">
                                Velocity is more than just a marketplace. We're a technology-driven ecosystem guaranteed to transform how you buy, sell, and experience cars.
                            </p>
                        </motion.div>
                    </div>

                    {/* Background Elements */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[120px] -z-10" />
                </section>

                {/* Stats Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-[#111] border border-white/5 p-8 rounded-2xl text-center hover:border-blue-500/30 transition-colors"
                            >
                                <div className="text-4xl md:text-5xl font-bold text-blue-500 mb-2">{stat.value}</div>
                                <div className="text-gray-400 font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Mission Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
                    <div className="bg-[#111] rounded-3xl border border-white/5 overflow-hidden">
                        <div className="grid md:grid-cols-2 gap-12 items-center p-8 md:p-12">
                            <div>
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 text-sm font-semibold mb-6">
                                    <Target className="w-4 h-4" />
                                    Our Mission
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold mb-6">Reimagining the Journey</h2>
                                <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                                    We believe finding your dream car should be as exhilarating as driving it. By combining cutting-edge technology with rigorous verification processes, we eliminate the friction and uncertainty from traditional car buying.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    {['Transparent Pricing', 'Verified Sellers', 'Instant Booking'].map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-gray-300">
                                            <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                                                <ArrowRight className="w-3 h-3" />
                                            </div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="relative h-[400px] rounded-2xl overflow-hidden group">
                                <img
                                    src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80"
                                    alt="Luxury Car"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Velocity?</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">Built on a foundation of trust and powered by innovation, we provide an unmatched automotive marketplace experience.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {values.map((val, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="bg-[#111] p-8 rounded-2xl border border-white/5 hover:bg-[#161616] transition-all group"
                            >
                                <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
                                    <val.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{val.title}</h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {val.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default AboutPage;
