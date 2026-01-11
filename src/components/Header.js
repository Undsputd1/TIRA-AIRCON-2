import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Header({ onMenuClick }) {
  const navigate = useNavigate();
  const location = useLocation();
  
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
          {/* Dark Mode Toggle Button - NOW WORKING */}
          <button 
            onClick={toggleDarkMode}
            className="flex items-center justify-center w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full transition-all hover:scale-105"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? (
              // Sun icon for dark mode (click to switch to light)
              <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12zM11 1h2v3h-2V1zm0 19h2v3h-2v-3zM3.515 4.929l1.414-1.414L7.05 5.636 5.636 7.05 3.515 4.93zM16.95 18.364l1.414-1.414 2.121 2.121-1.414 1.414-2.121-2.121zm2.121-14.85l1.414 1.415-2.121 2.121-1.414-1.414 2.121-2.121zM5.636 16.95l1.414 1.414-2.121 2.121-1.414-1.414 2.121-2.121zM23 11v2h-3v-2h3zM4 11v2H1v-2h3z"/>
              </svg>
            ) : (
              // Moon icon for light mode (click to switch to dark)
              <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3.75a1 1 0 0 1 1 1v1.5a1 1 0 1 1-2 0v-1.5a1 1 0 0 1 1-1zM12 18.25a1 1 0 0 1 1 1v1.5a1 1 0 1 1-2 0v-1.5a1 1 0 0 1 1-1zM20.25 12a1 1 0 0 1 1-1h1.5a1 1 0 1 1 0 2h-1.5a1 1 0 0 1-1-1zM4.25 12a1 1 0 0 1-1-1h-1.5a1 1 0 1 1 0 2h1.5a1 1 0 0 1 1-1zM18.364 5.636a1 1 0 0 1 0 1.414l-1.06 1.06a1 1 0 1 1-1.415-1.414l1.061-1.06a1 1 0 0 1 1.414 0zM7.051 16.949a1 1 0 0 1 0 1.414l-1.06 1.06a1 1 0 1 1-1.415-1.414l1.061-1.06a1 1 0 0 1 1.414 0zM18.364 18.364a1 1 0 0 1-1.414 0l-1.06-1.06a1 1 0 1 1 1.414-1.415l1.06 1.061a1 1 0 0 1 0 1.414zM7.051 7.051a1 1 0 0 1-1.414 0l-1.06-1.06a1 1 0 0 1 1.414-1.415l1.06 1.061a1 1 0 0 1 0 1.414z"/>
              </svg>
            )}
          </button>
          
          {/* Auth Buttons */}
          <div className="flex items-center space-x-2">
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
          </div>
          
          {/* Book Service Button */}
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