import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Header({ onMenuClick }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signOut } = useAuth();
  
  // Dark mode state
  const [darkMode, setDarkMode] = useState(false);

  // Toggle dark mode function
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    
    // Update HTML class
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Save to localStorage
    localStorage.setItem('darkMode', newDarkMode);
  };

  // Check saved preference on load
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const getUserInitial = () => {
    if (user?.email) {
      return user.email.charAt(0).toUpperCase();
    }
    if (user?.user_metadata?.full_name) {
      return user.user_metadata.full_name.charAt(0).toUpperCase();
    }
    return 'U';
  };

  return (
    <div className="top-nav w-full">
      <div className="w-full flex justify-between items-center py-3 px-6">
        <div className="flex items-center">
          <button 
            onClick={() => navigate('/')} 
            className="text-xl font-bold text-[#111418] dark:text-white flex items-center"
          >
            <img src="/images/TIRALOGO.png" alt="TIRA Logo" className="w-8 h-8 mr-2" />
            TIRA AIRCON
          </button>
        </div>
        
        <div className="flex items-center space-x-1">
          <button 
            onClick={() => navigate('/')} 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Home
          </button>
          <button 
            onClick={() => navigate('/service')} 
            className={`nav-link ${location.pathname === '/service' ? 'active' : ''}`}
          >
            Services
          </button>
          <button 
            onClick={() => navigate('/maintenance')} 
            className={`nav-link ${location.pathname === '/maintenance' ? 'active' : ''}`}
          >
            Maintenance
          </button>
          <button 
            onClick={() => navigate('/contact')} 
            className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}
          >
            Contact
          </button>
          <button 
            onClick={() => navigate('/about')} 
            className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
          >
            About
          </button>
          <button 
            onClick={() => navigate('/profile')} 
            className={`nav-link ${location.pathname === '/profile' ? 'active' : ''}`}
          >
            Profile
          </button>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Dark Mode Toggle Button - CORRECTED ICONS */}
          <button 
            onClick={toggleDarkMode}
            className="flex items-center justify-center w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full transition-all hover:scale-105"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? (
              // Moon icon - show moon when in DARK mode
              <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            ) : (
              // Sun icon - show sun when in LIGHT mode
              <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            )}
          </button>
          
          {/* Auth Buttons - CONDITIONAL */}
          <div className="flex items-center space-x-2">
            {user ? (
              // Logged in - show user profile and logout
              <>
                <button 
                  onClick={() => navigate('/profile')}
                  className="flex items-center space-x-2 text-[#111418] dark:text-white hover:text-[#1172d4] dark:hover:text-blue-400 transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium">
                      {getUserInitial()}
                    </span>
                  </div>
                  <span className="hidden md:inline">Profile</span>
                </button>
                <button 
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-all"
                >
                  Logout
                </button>
              </>
            ) : (
              // Not logged in - show login/signup
              <>
                <button 
                  onClick={() => navigate('/login')}
                  className="text-[#111418] dark:text-white font-medium hover:text-[#1172d4] dark:hover:text-blue-400 transition-colors"
                >
                  Log In
                </button>
                <button 
                  onClick={() => navigate('/signup')}
                  className="bg-[#1172d4] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#0d5cb5] transition-all"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
          
          {/* Book Service Button - Always visible */}
          <button 
            onClick={() => navigate('/service')}
            className="bg-[#1172d4] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#0d5cb5] transition-all"
          >
            Book Service
          </button>
        </div>
      </div>
    </div>
  );
}

export default Header;