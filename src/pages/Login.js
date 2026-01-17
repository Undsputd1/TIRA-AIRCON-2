import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { supabase } from '../utils/supabase';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetLinkLoading, setResetLinkLoading] = useState(false);
  const [resetLinkSent, setResetLinkSent] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { signIn } = useAuth();
  const { success, error } = useNotification();
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log('Attempting login with:', email);
      const { error: signInError } = await signIn(email, password);
      
      if (signInError) {
        console.error('Login error details:', signInError);
        
        // Better error messages
        if (signInError.message.includes('Invalid login credentials')) {
          throw new Error('❌ Wrong email or password. Please check and try again.');
        } else if (signInError.message.includes('Email not confirmed')) {
          throw new Error('📧 Please check your email to verify your account first.');
        } else if (signInError.message.includes('User not found')) {
          throw new Error('📭 No account found with this email. Please sign up first.');
        } else if (signInError.message.includes('network')) {
          throw new Error('🌐 Network error. Please check your connection.');
        } else {
          throw new Error('Login failed: ' + signInError.message);
        }
      }
      
      // Login successful
      console.log('✅ Login successful!');
      success('✅ Login successful! Redirecting to your profile...');
      navigate('/profile');
      
    } catch (err) {
      error(err.message);
      console.error('Login catch error:', err);
    } finally {
      setLoading(false);
    }
  };

  // This sends PASSWORD RESET email
  const handleSendResetLink = async (e) => {
    e.preventDefault();
    
    if (!email) {
      error('Please enter your email address');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      error('Please enter a valid email address');
      return;
    }

    setResetLinkLoading(true);
    try {
      // Using resetPasswordForEmail
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email,
        {
         emailRedirectTo: 'https://airconn-tira-2.netlify.app/auth/callback',
        }
      );

      if (resetError) {
        console.error('Reset link error details:', resetError);
        
        // Better error messages
        if (resetError.message.includes('rate limit')) {
          throw new Error('⚠️ Too many attempts. Please wait a few minutes.');
        } else if (resetError.message.includes('user not found')) {
          throw new Error('📭 No account found with this email address.');
        } else if (resetError.message.includes('disabled')) {
          throw new Error('⚠️ Password reset is currently disabled.');
        } else {
          throw resetError;
        }
      }
      
      setResetLinkSent(true);
      success('✅ Reset link sent! Check your email to set a new password.');
      
    } catch (err) {
      console.error('Reset link error:', err);
      error('Failed to send reset link: ' + err.message);
    } finally {
      setResetLinkLoading(false);
    }
  };

  const handleForgotPassword = () => {
    navigate('/forgot-password');
  };

  const handleSignUp = () => {
    navigate('/signup');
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
            <img src="/images/TIRALOGO.png" alt="TIRA Logo" className="w-24 h-24 mx-auto mb-4 rounded-lg shadow-lg" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Login to Your Account
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Manage your air conditioning services and maintenance records
            </p>
          </div>

          {/* Reset Link Success Message */}
          {resetLinkSent && (
            <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/30 border-l-4 border-green-500 rounded-lg">
              <div className="flex items-start">
                <div className="flex-shrink-0 text-green-600 dark:text-green-400">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-green-800 dark:text-green-200">
                    Reset link sent to <span className="font-bold">{email}</span>
                  </p>
                  <p className="mt-1 text-sm text-green-700 dark:text-green-300">
                    Check your email and click the link to set a new password.
                  </p>
                  <div className="mt-2 space-x-3">
                    <button
                      onClick={() => setResetLinkSent(false)}
                      className="text-sm text-green-600 dark:text-green-400 hover:underline"
                    >
                      Send another link
                    </button>
                    <span className="text-gray-400">•</span>
                    <button
                      onClick={handleSignUp}
                      className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Need an account?
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Login Form */}
          <div className="glass-card rounded-xl shadow-md p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={resetLinkSent}
                  className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600 disabled:opacity-60"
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
                  disabled={resetLinkSent}
                  className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600 disabled:opacity-60"
                />
              </div>

              <div className="flex justify-between items-center">
                <button 
                  type="button" 
                  onClick={handleForgotPassword}
                  className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Forgot password?
                </button>
                <button 
                  type="button" 
                  onClick={handleSignUp}
                  className="text-sm text-green-600 dark:text-green-400 hover:underline"
                >
                  Create account
                </button>
              </div>

              {/* Password Login Button */}
              <button
                type="submit"
                disabled={loading || resetLinkSent}
                className="w-full h-12 items-center justify-center rounded-lg bg-[#1172d4] text-white font-bold text-base hover:bg-[#0d5cb5] transition-all flex gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <span>Signing In...</span>
                    <div className="loading w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </>
                ) : (
                  'Log In with Password'
                )}
              </button>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white dark:bg-gray-800 text-gray-500">Or</span>
                </div>
              </div>

              {/* This button sends PASSWORD RESET email */}
              <button
                type="button"
                onClick={handleSendResetLink}
                disabled={resetLinkLoading || resetLinkSent || !email}
                className="w-full h-12 items-center justify-center rounded-lg bg-amber-600 text-white font-bold text-base hover:bg-amber-700 transition-all flex gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {resetLinkLoading ? (
                  <>
                    <span>Sending Reset Link...</span>
                    <div className="loading w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </>
                ) : (
                  <>
                    {/* ✅ UPDATED TEXT FOR CLARITY */}
                    <span>📧 Send Password Reset Email</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </>
                )}
              </button>
            </form>

            {/* Sign Up Link */}
            <div className="text-center mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Don't have an account?
                <button 
                  onClick={handleSignUp} 
                  className="text-blue-600 dark:text-blue-400 font-medium hover:underline ml-1"
                >
                  Sign up here
                </button>
              </p>
            </div>

            {/* Reset Link Info */}
            <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
              <div className="flex items-start">
                <div className="flex-shrink-0 text-amber-600 dark:text-amber-400 mt-0.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-2">
                  <p className="text-xs text-amber-700 dark:text-amber-300">
                    <span className="font-medium">📧 Password Reset Email:</span> Receive a password reset link via email. Click it to set a new password.
                  </p>
                </div>
              </div>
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
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
              <div className="w-8 h-8 bg-amber-100 dark:bg-amber-800 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-amber-600">🔐</span>
              </div>
              <p className="text-sm font-medium">Password Reset</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Login;