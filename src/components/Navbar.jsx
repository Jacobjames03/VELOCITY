import { useState, useEffect } from 'react';
import { Menu, X, Car, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        // { name: 'Browse', href: '#' },
        // { name: 'Sell', href: '/sell' },
        // { name: 'Pricing', href: '#' },
        { name: 'About', href: '/about' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5 shadow-lg' : 'bg-transparent'
                }`}
        >


            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    {/* Logo & Animation */}
                    <div
                        onClick={() => navigate('/')}
                        className="flex-shrink-0 flex items-center gap-2 cursor-pointer relative overflow-hidden pr-2"
                    >
                        {/* Animated Car Reveal */}


                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 relative z-10">
                            <Car className="text-white w-6 h-6" />
                        </div>

                        <div className="relative overflow-hidden">
                            <motion.span
                                initial={{ width: 0, opacity: 0 }}
                                animate={{ width: "auto", opacity: 1 }}
                                transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                                className="text-2xl font-bold tracking-tight text-white whitespace-nowrap block"
                            >
                                Velocity
                            </motion.span>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full"></span>
                            </a>
                        ))}
                    </div>

                    {/* Auth Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        {user ? (
                            <>
                                {user.isAdmin && (
                                    <button
                                        onClick={() => navigate('/admin')}
                                        className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all shadow-lg shadow-red-600/25 hover:shadow-red-600/40 transform hover:-translate-y-0.5"
                                    >
                                        Admin Panel
                                    </button>
                                )}

                                <button
                                    onClick={() => navigate('/dashboard')}
                                    className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                                >
                                    Dashboard
                                </button>

                                <div className="relative group/dropdown ml-2">
                                    <button className="flex items-center gap-2 text-white font-medium bg-white/10 px-4 py-2 rounded-xl hover:bg-white/20 transition-all border border-white/5">
                                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-xs">
                                            {user.name?.[0]}
                                        </div>
                                        {user.name}
                                    </button>

                                    <div className="absolute right-0 top-full mt-2 w-48 bg-[#111] border border-white/10 rounded-xl shadow-xl opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-200 transform origin-top-right z-50">
                                        <div className="py-2">
                                            <button
                                                onClick={() => navigate('/dashboard')}
                                                className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"
                                            >
                                                Dashboard Hub
                                            </button>
                                            <button
                                                onClick={() => navigate('/my-listings')}
                                                className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"
                                            >
                                                My Listings
                                            </button>
                                            <button
                                                onClick={() => navigate('/wishlist')}
                                                className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white"
                                            >
                                                My Wishlist
                                            </button>
                                            <div className="border-t border-white/10 my-1"></div>
                                            <button
                                                onClick={() => {
                                                    logout();
                                                    navigate('/');
                                                }}
                                                className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
                                            >
                                                Logout
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={() => navigate('/login')}
                                    className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                                >
                                    Log in
                                </button>
                                <button
                                    onClick={() => navigate('/signup')}
                                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transform hover:-translate-y-0.5"
                                >
                                    Sign Up
                                </button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="text-gray-300 hover:text-white p-2"
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#0a0a0a] border-b border-white/5 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="block px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="mt-4 pt-4 border-t border-white/5 flex flex-col gap-3">
                                {user ? (
                                    location.pathname !== '/welcome' && (
                                        <>
                                            <button
                                                onClick={() => { navigate('/dashboard'); setMobileMenuOpen(false); }}
                                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg shadow-blue-600/20"
                                            >
                                                Dashboard Hub
                                            </button>
                                            <button
                                                onClick={() => { navigate('/my-listings'); setMobileMenuOpen(false); }}
                                                className="w-full text-center text-gray-300 hover:text-white font-medium py-3 rounded-lg hover:bg-white/5 transition-colors"
                                            >
                                                My Listings
                                            </button>
                                            <button
                                                onClick={() => { navigate('/wishlist'); setMobileMenuOpen(false); }}
                                                className="w-full text-center text-gray-300 hover:text-white font-medium py-3 rounded-lg hover:bg-white/5 transition-colors"
                                            >
                                                My Wishlist
                                            </button>
                                            <button
                                                onClick={() => {
                                                    logout();
                                                    navigate('/');
                                                    setMobileMenuOpen(false);
                                                }}
                                                className="w-full text-center text-red-500 hover:text-red-400 font-medium py-3 rounded-lg hover:bg-red-500/10 transition-colors"
                                            >
                                                Sign Out
                                            </button>
                                        </>
                                    )
                                ) : (
                                    <>
                                        <button
                                            onClick={() => { navigate('/login'); setMobileMenuOpen(false); }}
                                            className="w-full text-center text-gray-300 hover:text-white font-medium py-3 rounded-lg hover:bg-white/5 transition-colors"
                                        >
                                            Log in
                                        </button>
                                        <button
                                            onClick={() => { navigate('/signup'); setMobileMenuOpen(false); }}
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg shadow-blue-600/20"
                                        >
                                            Sign Up
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
