import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

function Signup() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
      }

      const { error } = await signUp(email, password, fullName);
      if (error) throw error;
      
      alert('Account created successfully! Please check your email to verify your account.');
      // Redirect to login after successful signup
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (error) {
      alert('Signup failed: ' + error.message);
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

      {/* Hero Section */}
      <div className="@container">
        <div className="@[480px]:p-4">
          <div
            className="flex min-h-[200px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-lg items-center justify-center p-4"
            style={{
              backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
            }}
          >
            <div className="flex flex-col gap-2 text-center">
              <h1 className="text-white text-4xl font-black @[480px]:text-5xl">CREATE ACCOUNT</h1>
              <h2 className="text-white text-sm @[480px]:text-base">Join TIRA AIRCON for professional aircon services</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto max-w-md">
          {/* Signup Form */}
          <div className="glass-card rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 text-center">Create Your Account</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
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
                <p className="text-xs text-gray-500 mt-1">Password must be at least 6 characters long</p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 items-center justify-center rounded-lg bg-[#1172d4] text-white font-bold text-base hover:bg-[#0d5cb5] transition-all mt-4 flex gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span>Creating Account...</span>
                    <div className="loading w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </>
                ) : (
                  'Sign Up'
                )}
              </button>
            </form>
            
            <div className="text-center pt-4 border-t border-gray-200 dark:border-gray-700 mt-6">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Already have an account?
                <button 
                  type="button"
                  onClick={() => navigate('/login')} 
                  className="text-[#1172d4] hover:text-[#0d5cb5] font-semibold transition-colors ml-1"
                >
                  Log In
                </button>
              </p>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
            <h3 className="font-semibold text-lg mb-4 flex items-center">
              <span className="mr-2">✅</span> Account Benefits
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li className="flex items-center">
                <span className="mr-2">•</span> Schedule services and maintenance
              </li>
              <li className="flex items-center">
                <span className="mr-2">•</span> Track your service history
              </li>
              <li className="flex items-center">
                <span className="mr-2">•</span> Receive maintenance reminders
              </li>
              <li className="flex items-center">
                <span className="mr-2">•</span> Access exclusive offers
              </li>
              <li className="flex items-center">
                <span className="mr-2">•</span> Manage multiple AC units
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Signup;