import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ValueProps from './components/ValueProps';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import AuthPage from './pages/AuthPage';
import SellPage from './pages/SellPage';
import SellerDashboardPage from './pages/SellerDashboardPage';
import EditPage from './pages/EditPage';
import CarDetailsPage from './pages/CarDetailsPage';
import DashboardHub from './pages/DashboardHub';
import SearchPage from './pages/SearchPage';
import AdminPage from './pages/AdminPage';
import ProtectedRoute from './components/ProtectedRoute';
import AboutPage from './pages/AboutPage';

import UserChoicePage from './pages/UserChoicePage';
import BuyerDashboardPage from './pages/BuyerDashboardPage';
import FeaturedListings from './components/FeaturedListings';
import CategoryBrowser from './components/CategoryBrowser';

// Homepage Component
const HomePage = () => (
  <>
    <Navbar />
    <Hero />
    <CategoryBrowser />
    <FeaturedListings />
    <ValueProps />
    <CallToAction />
    <Footer />
  </>
);

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 font-sans selection:bg-blue-500/30">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/signup" element={<AuthPage />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardHub />
          </ProtectedRoute>
        } />

        <Route path="/sell-car" element={
          <ProtectedRoute>
            <SellPage />
          </ProtectedRoute>
        } />
        <Route path="/sell" element={<Navigate to="/sell-car" replace />} /> {/* Legacy Redirect */}

        <Route path="/my-listings" element={
          <ProtectedRoute>
            <SellerDashboardPage />
          </ProtectedRoute>
        } />

        <Route path="/edit-car/:id" element={
          <ProtectedRoute>
            <EditPage />
          </ProtectedRoute>
        } />

        <Route path="/buyer-dashboard" element={
          <ProtectedRoute>
            <BuyerDashboardPage />
          </ProtectedRoute>
        } />

        <Route path="/wishlist" element={
          <ProtectedRoute>
            <BuyerDashboardPage initialTab="wishlist" />
          </ProtectedRoute>
        } />

        {/* Public Routes */}
        <Route path="/browse" element={<SearchPage />} />
        <Route path="/cars/:id" element={<CarDetailsPage />} />
        <Route path="/search" element={<Navigate to="/browse" replace />} /> {/* Legacy Redirect */}

        <Route path="/welcome" element={<UserChoicePage />} />
        <Route path="/welcome" element={<UserChoicePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </div>
  )
}

export default App
