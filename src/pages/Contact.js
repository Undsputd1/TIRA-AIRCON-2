import React, { useState } from 'react'; // Removed useEffect
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import NavigationBar from '../components/NavigationBar';
import ContactHero from '../components/ContactHero';
import ContactInfo from '../components/ContactInfo';
import ContactForm from '../components/ContactForm';
// Removed useLocation import since it's not used

function Contact() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  // Removed location variable since it's not used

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
      <main className="flex-1 py-8 px-4">
        {/* Contact Hero Section */}
        <ContactHero />
        
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <ContactInfo />
            
            {/* Contact Form */}
            <ContactForm />
          </div>
        </div>
      </main>
    </div>
  );
}

export default Contact;