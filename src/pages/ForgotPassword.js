// src/pages/ForgotPassword.js - FIXED VERSION
import React, { useState } from 'react';
import { supabase } from '../utils/supabase';
import { useNotification } from '../contexts/NotificationContext';
import { useNavigate } from 'react-router-dom'; // REMOVED Link import
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { success, error } = useNotification();
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSubmit = async (e) => {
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

    setLoading(true);
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email,
        {
        redirectTo: 'https://airconn-tira-2.netlify.app/auth/callback',
        }
      );

      if (resetError) {
        // Handle specific errors
        if (resetError.message.includes('user not found')) {
          throw new Error('No account found with this email address');
        } else if (resetError.message.includes('rate limit')) {
          throw new Error('Too many attempts. Please try again in a few minutes.');
        } else if (resetError.message.includes('disabled')) {
          throw new Error('Password reset is currently disabled. Please contact support.');
        } else {
          throw resetError;
        }
      }

      // Success
      setEmailSent(true);
      success('✅ Password reset email sent! Check your inbox.');
      
    } catch (err) {
      console.error('Password reset error:', err);
      error(err.message || 'Failed to send reset email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetAgain = () => {
    setEmailSent(false);
    setEmail('');
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  const handleCreateAccount = () => {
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
        <h2 className="text-[#111418] dark:text-gray-100 text-lg font-bold flex-1 text-center pl-12">
          {emailSent ? 'Check Your Email' : 'Reset Password'}
        </h2>
        <button className="flex items-center justify-center w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full">
          {/* Theme toggle icons would go here */}
        </button>
      </div>

      {/* Hero Section */}
      <div className="@container">
        <div className="@[480px]:p-4">
          <div
            className="flex min-h-[180px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-lg items-center justify-center p-4"
            style={{
              backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80")'
            }}
          >
            <div className="flex flex-col gap-2 text-center">
              <h1 className="text-white text-3xl font-black @[480px]:text-4xl">
                {emailSent ? 'EMAIL SENT' : 'FORGOT PASSWORD'}
              </h1>
              <h2 className="text-white text-sm @[480px]:text-base">
                {emailSent ? 'Check your inbox' : 'Reset your account password'}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <img 
              src="/images/TIRALOGO.png" 
              alt="TIRA Logo" 
              className="w-20 h-20 mx-auto mb-4 rounded-lg shadow-lg"
            />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {emailSent ? 'Check Your Email' : 'Reset Your Password'}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {emailSent 
                ? 'We\'ve sent you a password reset link' 
                : 'Enter your email to receive a password reset link'}
            </p>
          </div>

          {/* Success Message */}
          {emailSent ? (
            <div className="glass-card rounded-xl shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Reset Link Sent!
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                We've sent a password reset link to:
              </p>
              
              <p className="font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 py-2 px-4 rounded-lg mb-6">
                {email}
              </p>
              
              <div className="space-y-3">
                <button
                  onClick={handleResetAgain}
                  className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Send Another Link
                </button>
                
                <button
                  onClick={handleBackToLogin}
                  className="w-full py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  Back to Login
                </button>
              </div>
              
              <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0 text-yellow-500 dark:text-yellow-400">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-yellow-700 dark:text-yellow-300">
                      <span className="font-medium">Important:</span> If you don't see the email, check your spam folder. The reset link expires in 24 hours.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Forgot Password Form */
            <div className="glass-card rounded-xl shadow-md p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    required
                    autoFocus
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-[#1172d4] text-white rounded-lg font-medium hover:bg-[#0d5cb5] transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <span>Sending Reset Link...</span>
                      <div className="ml-2 w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    </>
                  ) : (
                    'Send Reset Link'
                  )}
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Remember your password?{' '}
                  <button
                    onClick={handleBackToLogin}
                    className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                  >
                    Sign in here
                  </button>
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Don't have an account?{' '}
                  <button
                    onClick={handleCreateAccount}
                    className="text-green-600 dark:text-green-400 font-medium hover:underline"
                  >
                    Create account
                  </button>
                </p>
              </div>

              {/* Help Info */}
              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0 text-blue-600 dark:text-blue-400">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h4 className="font-medium text-blue-800 dark:text-blue-300 mb-1">
                      What happens next?
                    </h4>
                    <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1">
                      <li>1. Enter your email and click "Send Reset Link"</li>
                      <li>2. Check your email for a password reset link</li>
                      <li>3. Click the link to set a new password</li>
                      <li>4. Sign in with your new password</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Contact Support */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Need help? Contact our support team at{' '}
              <a 
                href="mailto:support@tira-aircon.com" 
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                support@tira-aircon.com
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default ForgotPassword;