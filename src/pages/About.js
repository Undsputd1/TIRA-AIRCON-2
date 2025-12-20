import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import NavigationBar from '../components/NavigationBar';
import AboutHero from '../components/AboutHero';
import CompanyStory from '../components/CompanyStory';
import TeamSection from '../components/TeamSection';

function About() {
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
        {/* About Hero Section */}
        <AboutHero />
        
        {/* Company Story Section */}
        <CompanyStory />
        
        {/* Team Section */}
        <TeamSection />
      </main>
    </div>
  );
}

export default About;