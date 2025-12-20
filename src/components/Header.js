import React from 'react';
import { useNavigate } from 'react-router-dom';

function Header({ onMenuClick }) {
  const navigate = useNavigate();

  return (
    <div className="top-nav w-full">
      <div className="w-full flex justify-between items-center py-3 px-6">
        <div className="flex items-center">
          <button 
            onClick={() => navigate('/')} 
            className="text-xl font-bold text-[#111418] dark:text-white flex items-center"
          >
            <img src="/TIRALOGO.png" alt="TIRA Logo" className="w-8 h-8 mr-2" />
            TIRA AIRCON
          </button>
        </div>
        
        <div className="flex items-center space-x-1">
          <button onClick={() => navigate('/')} className="nav-link active">Home</button>
          <button onClick={() => navigate('/service')} className="nav-link">Services</button>
          <button onClick={() => navigate('/maintenance')} className="nav-link">Maintenance</button>
          <button onClick={() => navigate('/contact')} className="nav-link">Contact</button>
          <button onClick={() => navigate('/about')} className="nav-link">About</button>
          <button onClick={() => navigate('/profile')} className="nav-link">Profile</button>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Theme Toggle */}
          <button className="flex items-center justify-center w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3.75a1 1 0 0 1 1 1v1.5a1 1 0 1 1-2 0v-1.5a1 1 0 0 1 1-1zM12 18.25a1 1 0 0 1 1 1v1.5a1 1 0 1 1-2 0v-1.5a1 1 0 0 1 1-1z"/>
            </svg>
          </button>
          
          {/* Auth Buttons - NOW WORKING */}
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