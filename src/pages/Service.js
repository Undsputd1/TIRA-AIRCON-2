import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import NavigationBar from '../components/NavigationBar';
import ServiceHero from '../components/ServiceHero';
import ServicesGrid from '../components/ServicesGrid';
import ServiceCTA from '../components/ServiceCTA';

function Service() {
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
        {/* Service Hero Section */}
        <ServiceHero />
        
        {/* Services Grid */}
        <ServicesGrid />
        
        {/* Call to Action Section */}
        <div className="container mx-auto max-w-6xl px-4">
          <ServiceCTA />
        </div>
      </main>
    </div>
  );
}

export default Service;