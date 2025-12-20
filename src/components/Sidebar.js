import React from 'react';

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Overlay */}
      <div 
        className={`sidebar-overlay ${isOpen ? 'active' : ''}`} 
        onClick={onClose}
      ></div>
      
      {/* Sidebar */}
      <div id="sidebar" className={`sidebar ${isOpen ? 'active' : ''}`}>
        <div className="sidebar-header">
          <h2>Menu</h2>
        </div>
        <a href="/" className="active">🏠 Home</a>
        <a href="/service">⚙️ Services</a>
        <a href="/maintenance">🔧 Maintenance</a>
        <a href="/installation">🔩 Installation</a>
        <a href="/contact">☎️ Contact</a>
        <a href="/profile">👤 Profile</a>
        <a href="#" id="sidebar-login" style={{ display: 'none' }}>🔑 Login</a>
        <a href="#" id="sidebar-logout" style={{ display: 'none' }}>🚪 Logout</a>
      </div>
    </>
  );
}

export default Sidebar;