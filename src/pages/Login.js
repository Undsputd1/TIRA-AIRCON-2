import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isAdminLogin) {
        // For now, redirect to same page but you can create admin login later
        alert('Admin login would redirect to admin panel');
        return;
      }

      const { error } = await signIn(email, password);
      if (error) throw error;
      
      alert('Login successful! Redirecting...');
      // Will be handled by AuthContext
    } catch (error) {
      alert('Login failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col justify-between overflow-x-hidden">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={toggleSidebar} />
      
      {/* Desktop Header */}
      <Header onMenuClick={toggleSidebar} />
      
      {/* Mobile Navigation Bar */}
      <div className="flex items-center p-4 pb-2 justify-between md:hidden">
        <h2 className="text-[#111418] dark:text-gray-100 text-lg font-bold flex-1 text-center pl-12">LOGIN</h2>
        <button className="flex items-center justify-center w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full">
          {/* Theme toggle icons would go here */}
        </button>
      </div>

      {/* Hero Section */}
      <div className="@container">
        <div className="@[480px]:p-4">
          <div
            className="flex min-h-[200px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-lg items-center justify-center p-4"
            style={{
              backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
            }}
          >
            <div className="flex flex-col gap-2 text-center">
              <h1 className="text-white text-4xl font-black @[480px]:text-5xl">WELCOME BACK</h1>
              <h2 className="text-white text-sm @[480px]:text-base">Access your aircon service account</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <img src="/TIRALOGO.png" alt="TIRA Logo" className="w-24 h-24 mx-auto mb-4 rounded-lg shadow-lg" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {isAdminLogin ? 'Admin Access' : 'Login to Your Account'}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              {isAdminLogin 
                ? 'Log in to manage system administration and user accounts.' 
                : 'Manage your air conditioning services and maintenance records'
              }
            </p>
          </div>

          {/* Login Form */}
          <div className="glass-card rounded-xl shadow-md p-6">
            {/* User Type Selection */}
            <div className="flex gap-2 mb-6">
              <button
                type="button"
                className={`user-type-btn flex-1 py-3 rounded-lg border-2 font-medium transition-all ${
                  !isAdminLogin 
                    ? 'bg-[#1172d4] text-white border-[#1172d4]' 
                    : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300'
                }`}
                onClick={() => setIsAdminLogin(false)}
              >
                👤 User Login
              </button>
              <button
                type="button"
                className={`user-type-btn flex-1 py-3 rounded-lg border-2 font-medium transition-all ${
                  isAdminLogin 
                    ? 'bg-[#1172d4] text-white border-[#1172d4]' 
                    : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300'
                }`}
                onClick={() => setIsAdminLogin(true)}
              >
                🔧 Admin Login
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
                />
              </div>

              <div className="text-right">
                <button type="button" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 items-center justify-center rounded-lg bg-[#1172d4] text-white font-bold text-base hover:bg-[#0d5cb5] transition-all flex gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span>Signing In...</span>
                    <div className="loading w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </>
                ) : (
                  'Log In'
                )}
              </button>
            </form>

            <div className="text-center mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Don't have an account?
                <button onClick={() => navigate('/signup')} className="text-blue-600 dark:text-blue-400 font-medium hover:underline ml-1">
                  Sign up here
                </button>
              </p>
            </div>

            {/* Admin Login Link */}
            <div className="text-center mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Are you an administrator?
                <button onClick={() => navigate('/admin-login')} className="text-blue-600 dark:text-blue-400 font-medium hover:underline ml-1">
                  Click here for admin login
                </button>
              </p>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-blue-600">📅</span>
              </div>
              <p className="text-sm font-medium">Schedule Services</p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-green-600">📋</span>
              </div>
              <p className="text-sm font-medium">Track Maintenance</p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-purple-600">💳</span>
              </div>
              <p className="text-sm font-medium">Manage Payments</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Login;