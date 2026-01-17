import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import NotificationContainer from './components/NotificationContainer';
import './styles/globals.css';

// Import pages
import Home from './pages/Home';
import Service from './pages/Service';
import Maintenance from './pages/Maintenance';
import Contact from './pages/Contact';
import Profile from './pages/Profile';
import About from './pages/About';
import Login from './pages/Login';
import Signup from './pages/Signup';
import EditProfile from './pages/EditProfile';
import AdminDashboard from './pages/AdminDashboard';
import Bookings from './pages/Bookings';
import Callback from './pages/Callback';
import ForgotPassword from './pages/ForgotPassword';  // ADD THIS
import ResetPassword from './pages/ResetPassword';    // ADD THIS

// Import Admin pages
import Users from './pages/admin/Users';
import Services from './pages/admin/Services';
import AdminBookings from './pages/admin/Bookings';
import AdminReports from './pages/admin/Reports';
import AdminSettings from './pages/admin/Settings';
import Contacts from './pages/admin/Contacts';

function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <Router>
          <div className="App">
            <NotificationContainer />
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/service" element={<Service />} />
              <Route path="/maintenance" element={<Maintenance />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/auth/callback" element={<Callback />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />    {/* ADDED */}
              <Route path="/reset-password" element={<ResetPassword />} />      {/* ADDED */}
              
              {/* Protected / User Routes */}
              <Route path="/profile" element={<Profile />} />
              <Route path="/edit-profile" element={<EditProfile />} />
              <Route path="/bookings" element={<Bookings />} />
              
              {/* Admin Routes */}
              <Route path="/admin-dashboard" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<Users />} />
              <Route path="/admin/services" element={<Services />} />
              <Route path="/admin/bookings" element={<AdminBookings />} />
              <Route path="/admin/reports" element={<AdminReports />} />
              <Route path="/admin/settings" element={<AdminSettings />} />
              <Route path="/admin/contacts" element={<Contacts />} />
            </Routes>
          </div>
        </Router>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;