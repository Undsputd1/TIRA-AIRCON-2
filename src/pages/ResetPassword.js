// src/pages/ResetPassword.js
import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../contexts/NotificationContext';

function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [validSession, setValidSession] = useState(false);
  const { success, error } = useNotification();
  const navigate = useNavigate();

  // Check if user has a valid recovery session
  useEffect(() => {
    const checkRecoverySession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session) {
          // ✅ FIX: Sign out immediately when page loads
          console.log('User is logged in from reset link, signing out...');
          await supabase.auth.signOut();
          
          // Get fresh session (should be null now)
          const { data: { session: newSession } } = await supabase.auth.getSession();
          
          if (!newSession) {
            setValidSession(true); // Good - user is not logged in
          } else {
            error('Unable to clear session. Please try again.');
            setTimeout(() => navigate('/login'), 2000);
          }
        } else {
          setValidSession(true); // Already not logged in
        }
      } catch (err) {
        console.error('Session check error:', err);
        error('Unable to verify reset link');
        setTimeout(() => navigate('/login'), 2000);
      }
    };

    checkRecoverySession();
  }, [navigate, error]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!password || !confirmPassword) {
      error('Please fill in both password fields');
      return;
    }
    
    if (password !== confirmPassword) {
      error('Passwords do not match');
      return;
    }
    
    if (password.length < 6) {
      error('Password must be at least 6 characters');
      return;
    }
    
    // Check for password strength
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    
    if (!hasUpperCase || !hasLowerCase || !hasNumbers) {
      error('Password should include uppercase, lowercase letters and numbers');
      return;
    }

    setLoading(true);
    try {
      // Update user password
      const { error: updateError } = await supabase.auth.updateUser({
        password: password
      });
      
      if (updateError) throw updateError;
      
      success('✅ Password updated successfully! Redirecting to login...');
      
      // Sign out to clear recovery session
      await supabase.auth.signOut();
      
      // Redirect to login after delay
      setTimeout(() => {
        navigate('/login');
      }, 2000);
      
    } catch (err) {
      console.error('Password reset error:', err);
      
      if (err.message.includes('Auth session missing')) {
        error('Reset link expired. Please request a new one.');
        setTimeout(() => navigate('/forgot-password'), 3000);
      } else {
        error('Failed to update password: ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  if (!validSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#1172d4] mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
            Verifying reset link...
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Please wait while we validate your password reset request.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <img 
            src="/images/TIRALOGO.png" 
            alt="TIRA Logo" 
            className="w-20 h-20 mx-auto mb-4 rounded-lg shadow-lg"
          />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Set New Password
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Create a strong password for your account
          </p>
        </div>

        {/* Password Reset Form */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                New Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Must be at least 6 characters with uppercase, lowercase, and numbers
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Confirm New Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
            </div>

            {/* Password Strength Indicator */}
            {password.length > 0 && (
              <div className="bg-gray-50 dark:bg-gray-750 rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Password Strength
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-2 ${password.length >= 6 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <span className="text-sm">At least 6 characters</span>
                  </div>
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-2 ${/[A-Z]/.test(password) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <span className="text-sm">Uppercase letter</span>
                  </div>
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-2 ${/[a-z]/.test(password) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <span className="text-sm">Lowercase letter</span>
                  </div>
                  <div className="flex items-center">
                    <div className={`w-3 h-3 rounded-full mr-2 ${/\d/.test(password) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    <span className="text-sm">Contains number</span>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-[#1172d4] hover:bg-[#0d5cb5] text-white font-medium rounded-lg transition-colors duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span>Updating Password...</span>
                  <div className="ml-2 w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                </>
              ) : (
                'Update Password'
              )}
            </button>

            <div className="text-center pt-4 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Remember your password?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                >
                  Back to Login
                </button>
              </p>
            </div>
          </form>

          {/* Security Notice */}
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded-lg">
            <div className="flex">
              <div className="flex-shrink-0 text-blue-600 dark:text-blue-400">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <strong>Security Tip:</strong> Use a unique password that you don't use elsewhere. Your password is securely encrypted.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;