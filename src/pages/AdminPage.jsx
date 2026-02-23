import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    Users,
    Car,
    Tags,
    Trash2,
    Search,
    TrendingUp,
    DollarSign,
    Shield,
    LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BackButton from '../components/BackButton';

const AdminPage = () => {
    const { user, logout, isLoading: authLoading } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview');
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [content, setContent] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!authLoading) {
            if (!user || !user.isAdmin) {
                navigate('/');
            }
        }
    }, [user, authLoading, navigate]);

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        setError('');
        try {
            if (activeTab === 'overview') {
                const res = await axios.get('http://localhost:5000/api/admin/stats');
                setStats(res.data);
            } else if (activeTab === 'users') {
                const res = await axios.get('http://localhost:5000/api/admin/users');
                setUsers(res.data);
            } else if (activeTab === 'content') {
                const res = await axios.get('http://localhost:5000/api/admin/content');
                setContent(res.data);
            } else if (activeTab === 'categories') {
                const res = await axios.get('http://localhost:5000/api/admin/categories');
                setCategories(res.data.brands);
            }
        } catch (err) {
            console.error(err);
            setError('Failed to fetch data');
            if (err.response && err.response.status === 401) {
                // Auth token likely invalid or not admin, will be handled by interceptor or effect
            }
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = async (id) => {
        if (!window.confirm('Are you sure? This will delete the user and all their listings.')) return;
        try {
            await axios.delete(`http://localhost:5000/api/admin/users/${id}`);
            setUsers(users.filter(u => u._id !== id));
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to delete user');
        }
    };

    const handleDeleteContent = async (id) => {
        if (!window.confirm('Are you sure you want to delete this listing?')) return;
        try {
            await axios.delete(`http://localhost:5000/api/admin/content/${id}`);
            setContent(content.filter(c => c._id !== id));
        } catch (err) {
            alert('Failed to delete content');
        }
    };

    if (authLoading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-white">Loading...</div>;

    const TabButton = ({ id, label, icon: Icon }) => (
        <button
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-3 px-6 py-4 rounded-xl transition-all w-full text-left font-medium ${activeTab === id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
        >
            <Icon className="w-5 h-5" />
            {label}
        </button>
    );

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white flex">
            {/* Sidebar */}
            <div className="w-64 bg-[#111] border-r border-white/5 p-6 flex flex-col fixed h-full">
                <div className="flex items-center gap-2 mb-10 px-2">
                    <BackButton className="!p-0 !bg-transparent hover:!text-blue-500 mr-2" />
                    <Shield className="w-8 h-8 text-blue-500" />
                    <span className="text-xl font-bold">Admin Panel</span>
                </div>

                <div className="space-y-2 flex-1">
                    <TabButton id="overview" label="Overview" icon={LayoutDashboard} />
                    <TabButton id="users" label="Users" icon={Users} />
                    <TabButton id="content" label="Content" icon={Car} />
                    <TabButton id="categories" label="Categories" icon={Tags} />
                </div>

                <button
                    onClick={() => {
                        logout();
                        navigate('/');
                    }}
                    className="mt-auto flex items-center gap-3 px-6 py-4 rounded-xl text-gray-400 hover:bg-red-500/10 hover:text-red-500 transition-all font-medium"
                >
                    <LogOut className="w-5 h-5 r" />
                    Sign Out
                </button>
            </div>

            {/* Main Content */}
            <div className="flex-1 ml-64 p-8">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold capitalize">{activeTab}</h1>
                        <p className="text-gray-400 mt-1">Manage your application {activeTab}</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <div className="font-semibold">{user?.name}</div>
                            <div className="text-xs text-gray-500">{user?.email}</div>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">
                            {user?.name?.[0]}
                        </div>
                    </div>
                </header>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                    </div>
                ) : (
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Overview Tab */}
                        {activeTab === 'overview' && stats && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-[#111] p-6 rounded-2xl border border-white/5">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-blue-500/20 text-blue-500 rounded-xl">
                                            <Users className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-lg font-medium text-gray-400">Total Users</h3>
                                    </div>
                                    <div className="text-4xl font-bold">{stats.userCount}</div>
                                </div>
                                <div className="bg-[#111] p-6 rounded-2xl border border-white/5">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-purple-500/20 text-purple-500 rounded-xl">
                                            <Car className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-lg font-medium text-gray-400">Total Listings</h3>
                                    </div>
                                    <div className="text-4xl font-bold">{stats.carCount}</div>
                                </div>
                                <div className="bg-[#111] p-6 rounded-2xl border border-white/5">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-emerald-500/20 text-emerald-500 rounded-xl">
                                            <DollarSign className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-lg font-medium text-gray-400">Total Asset Value</h3>
                                    </div>
                                    <div className="text-4xl font-bold">${stats.totalValue.toLocaleString()}</div>
                                </div>

                                <div className="col-span-1 md:col-span-3 bg-[#111] p-6 rounded-2xl border border-white/5 mt-6">
                                    <h3 className="text-xl font-bold mb-6">Top Brands</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                        {stats.brands.map((brand) => (
                                            <div key={brand._id} className="bg-white/5 p-4 rounded-xl text-center">
                                                <div className="font-bold text-lg mb-1">{brand._id}</div>
                                                <div className="text-blue-400 text-sm">{brand.count} listings</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Users Tab */}
                        {activeTab === 'users' && (
                            <div className="bg-[#111] rounded-2xl border border-white/5 overflow-hidden">
                                <table className="w-full text-left">
                                    <thead className="bg-white/5 text-gray-400 uppercase text-xs">
                                        <tr>
                                            <th className="px-6 py-4">User</th>
                                            <th className="px-6 py-4">Email</th>
                                            <th className="px-6 py-4">Role</th>
                                            <th className="px-6 py-4">Joined</th>
                                            <th className="px-6 py-4 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {users.map((user) => (
                                            <tr key={user._id} className="hover:bg-white/5 transition-colors">
                                                <td className="px-6 py-4 font-medium">{user.name}</td>
                                                <td className="px-6 py-4 text-gray-400">{user.email}</td>
                                                <td className="px-6 py-4">
                                                    {user.isAdmin ? (
                                                        <span className="bg-blue-500/20 text-blue-500 px-2 py-1 rounded text-xs font-bold">Admin</span>
                                                    ) : (
                                                        <span className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs">User</span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-gray-400">
                                                    {new Date(user.createdAt).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    {!user.isAdmin && (
                                                        <button
                                                            onClick={() => handleDeleteUser(user._id)}
                                                            className="text-red-500 hover:text-red-400 hover:bg-red-500/10 p-2 rounded-lg transition-colors"
                                                            title="Delete User"
                                                        >
                                                            <Trash2 className="w-5 h-5" />
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* Content Tab */}
                        {activeTab === 'content' && (
                            <div className="bg-[#111] rounded-2xl border border-white/5 overflow-hidden">
                                <table className="w-full text-left">
                                    <thead className="bg-white/5 text-gray-400 uppercase text-xs">
                                        <tr>
                                            <th className="px-6 py-4">Vehicle</th>
                                            <th className="px-6 py-4">Price</th>
                                            <th className="px-6 py-4">Seller</th>
                                            <th className="px-6 py-4">Posted</th>
                                            <th className="px-6 py-4 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {content.map((item) => (
                                            <tr key={item._id} className="hover:bg-white/5 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-lg bg-gray-800 overflow-hidden">
                                                            {item.images?.[0] && (
                                                                <img src={item.images[0]} alt="" className="w-full h-full object-cover" />
                                                            )}
                                                        </div>
                                                        <div>
                                                            <div className="font-medium">{item.basicInfo.year} {item.basicInfo.brand}</div>
                                                            <div className="text-xs text-gray-500">{item.basicInfo.model}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-blue-400 font-medium">${item.price.toLocaleString()}</td>
                                                <td className="px-6 py-4 text-gray-400">
                                                    <div>{item.seller?.name || 'Unknown'}</div>
                                                    <div className="text-xs opacity-50">{item.seller?.email}</div>
                                                </td>
                                                <td className="px-6 py-4 text-gray-400">
                                                    {new Date(item.createdAt).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <button
                                                        onClick={() => handleDeleteContent(item._id)}
                                                        className="text-red-500 hover:text-red-400 hover:bg-red-500/10 p-2 rounded-lg transition-colors"
                                                        title="Delete Listing"
                                                    >
                                                        <Trash2 className="w-5 h-5" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* Categories Tab */}
                        {activeTab === 'categories' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-[#111] p-6 rounded-2xl border border-white/5">
                                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                        <Tags className="w-5 h-5 text-blue-500" />
                                        Active Brands
                                    </h3>
                                    <div className="space-y-2">
                                        {categories.map((brand, idx) => (
                                            <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                                                <span className="font-medium">{brand}</span>
                                                <span className="text-xs bg-blue-500/20 text-blue-500 px-2 py-1 rounded">Active</span>
                                            </div>
                                        ))}
                                        {categories.length === 0 && (
                                            <div className="text-gray-500 text-center py-4">No categories found</div>
                                        )}
                                    </div>
                                    <div className="mt-6 pt-6 border-t border-white/5">
                                        <p className="text-sm text-gray-400">
                                            Note: Categories are currently automatically generated from active listings.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default AdminPage;
