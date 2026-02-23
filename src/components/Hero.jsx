import { useState, useEffect } from 'react';
import { Search, ChevronDown, Calendar, Car, Gauge } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Hero = () => {
    const navigate = useNavigate();
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center pt-20">
            {/* Premium Background */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#000000] to-[#0a0a0a]"></div>

                {/* Abstract Textures */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)', backgroundSize: '30px 30px', maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)' }}></div>

                {/* Ambient Glow */}
                <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-500/10 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-purple-500/10 blur-[100px] rounded-full"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 mb-6 backdrop-blur-md">
                        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                        <span className="text-xs font-medium text-white shadow-sm">#1 Trusted Car Marketplace</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight drop-shadow-lg">
                        Find the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Perfect Car</span><br />
                        at the Perfect Price.
                    </h1>

                    <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto drop-shadow-md font-medium">
                        Browse thousands of verified listings with transparent history reports and secure financing options.
                    </p>

                    {/* Search Component */}
                    {/* Search Component Removed by User Request */}
                    {/* <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-2xl relative z-50">
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="relative flex-1">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search by car name, brand, or model..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                    className="w-full h-14 bg-black/40 rounded-xl pl-12 pr-4 text-white placeholder-gray-400 border border-white/10 focus:border-blue-500 focus:outline-none transition-colors"
                                />
                            </div>
                            <button
                                onClick={handleSearch}
                                className="h-14 px-8 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold text-white transition-colors shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 group whitespace-nowrap"
                            >
                                <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                Search
                            </button>
                        </div>
                    </div> */}
                    <div className="h-10"></div> {/* Spacer to keep layout balanced */}
                </motion.div>
            </div>

            {/* Decorative gradient blur at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10"></div>
        </section>
    );
};

export default Hero;
