import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import NavigationBar from '../components/NavigationBar';
import MaintenanceHero from '../components/MaintenanceHero';
import MaintenanceForm from '../components/MaintenanceForm';

function Maintenance() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="relative">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={toggleSidebar} />
      
      {/* Desktop Header */}
      <Header onMenuClick={toggleSidebar} />
      
      {/* Mobile Navigation Bar */}
      <NavigationBar onMenuClick={toggleSidebar} />

      {/* Page Content */}
      <main>
        {/* Maintenance Hero Section */}
        <MaintenanceHero />
        
        {/* Maintenance Form */}
        <MaintenanceForm />
      </main>
    </div>
  );
}

export default Maintenance;