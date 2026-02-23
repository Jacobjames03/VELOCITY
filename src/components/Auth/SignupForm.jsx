import { Eye, EyeOff, Lock, Mail, User, Phone, CheckCircle, XCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const SignupForm = ({ switchToLogin }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [strength, setStrength] = useState(0);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const { register, login } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        let score = 0;
        if (password.length > 5) score += 1;
        if (password.length > 8) score += 1;
        if (/[A-Z]/.test(password)) score += 1;
        if (/[0-9]/.test(password)) score += 1;
        if (/[^A-Za-z0-9]/.test(password)) score += 1;
        setStrength(score);
    }, [password]);

    const getStrengthParams = () => {
        if (strength <= 1) return { width: '20%', color: 'bg-red-500', label: 'Weak' };
        if (strength <= 3) return { width: '60%', color: 'bg-yellow-500', label: 'Good' };
        return { width: '100%', color: 'bg-green-500', label: 'Strong' };
    };

    const strengthParams = getStrengthParams();

    const validateForm = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.trim())) return "Please enter a valid email address";
        if (strength < 2) return "Password is too weak. Add numbers or special characters.";
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        const validationError = validateForm();
        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            await register(undefined, email.trim(), password, undefined); // Name and phone undefined

            // Auto-login after registration
            await login(email.trim(), password);

            setSuccess('Account created! Redirecting...');
            setTimeout(() => {
                navigate('/dashboard');
            }, 1000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to register');
        }
    };

    return (
        <form className="space-y-4" onSubmit={handleSubmit}>
            {error && <div className="text-red-500 text-sm text-center bg-red-500/10 py-2 rounded-lg">{error}</div>}
            {success && <div className="text-green-500 text-sm text-center bg-green-500/10 py-2 rounded-lg">{success}</div>}

            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Email Address</label>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-10 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Password</label>
                <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a strong password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-10 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                    >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                </div>

                {/* Password Strength Meter */}
                {password.length > 0 && (
                    <div className="mt-2 text-xs">
                        <div className="flex justify-between mb-1">
                            <span className="text-gray-400">Password strength:</span>
                            <span className={`font-medium ${strengthParams.color.replace('bg-', 'text-')}`}>{strengthParams.label}</span>
                        </div>
                        <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                            <div
                                className={`h-full ${strengthParams.color} transition-all duration-300 ease-out`}
                                style={{ width: strengthParams.width }}
                            ></div>
                        </div>
                        <ul className="mt-2 space-y-1 text-gray-500">
                            <li className={`flex items-center gap-1 ${password.length >= 8 ? 'text-green-500' : ''}`}>
                                {password.length >= 8 ? <CheckCircle className="w-3 h-3" /> : <div className="w-3 h-3 rounded-full border border-gray-500" />} At least 8 characters
                            </li>
                            <li className={`flex items-center gap-1 ${/[0-9]/.test(password) ? 'text-green-500' : ''}`}>
                                {/[0-9]/.test(password) ? <CheckCircle className="w-3 h-3" /> : <div className="w-3 h-3 rounded-full border border-gray-500" />} Contains number
                            </li>
                        </ul>
                    </div>
                )}
            </div>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/20 mt-4">
                Create Account
            </button>
        </form>
    );
};

export default SignupForm;
