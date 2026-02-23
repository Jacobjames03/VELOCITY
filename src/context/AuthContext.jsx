import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Configure axios defaults
    axios.defaults.withCredentials = true;
    const API_URL = 'http://localhost:5000/api/auth';

    useEffect(() => {
        const checkUser = async () => {
            const storedUser = localStorage.getItem('user');
            const storedToken = localStorage.getItem('token');

            if (storedUser && storedToken) {
                const userData = JSON.parse(storedUser);
                setUser(userData);
                // Set default header for future requests
                axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
            }
            setIsLoading(false);
        };
        checkUser();

        // Setup Axios interceptor to handle 401 Unauthorized responses
        const interceptor = axios.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response && error.response.status === 401) {
                    // Logic to logout user if token is invalid/expired
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    delete axios.defaults.headers.common['Authorization'];
                    setUser(null);
                }
                return Promise.reject(error);
            }
        );

        return () => {
            axios.interceptors.response.eject(interceptor);
        };
    }, []);

    const login = async (email, password) => {
        const response = await axios.post(`${API_URL}/login`, { email, password });
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data));
            axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
        }
        setUser(response.data);
        return response.data;
    };

    const register = async (name, email, password, phone) => {
        const response = await axios.post(`${API_URL}/register`, { name, email, password, phone });
        // setUser(response.data); // Don't auto-login
        return response.data;
    };

    const logout = async () => {
        setUser(null); // Update UI immediately
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        delete axios.defaults.headers.common['Authorization'];
        try {
            await axios.post(`${API_URL}/logout`);
        } catch (error) {
            console.error('Logout error', error);
        }
    };

    const toggleWishlist = async (carId) => {
        try {
            const response = await axios.post('http://localhost:5000/api/users/wishlist', { carId });
            // Update local user state
            const updatedUser = { ...user, wishlist: response.data.wishlist };
            setUser(updatedUser);
            localStorage.setItem('user', JSON.stringify(updatedUser)); // Persist update
            return updatedUser;
        } catch (error) {
            console.error('Wishlist error', error);
            throw error;
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isLoading, toggleWishlist }}>
            {children}
        </AuthContext.Provider>
    );
};
