import React from 'react';
import Header from '../components/Header';
import NavigationBar from '../components/NavigationBar';
import HeroSlider from '../components/HeroSlider';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import FloatingBookButton from '../components/FloatingBookButton';

function Home() {
  return (
    <div className="relative">
      {/* Desktop Header */}
      <Header />
      
      {/* Mobile Navigation Bar */}
      <NavigationBar />

      {/* Main content area */}
      <main>
        {/* Hero Slider */}
        <HeroSlider />
        
        {/* Services Section */}
        <ServicesSection />
        
        {/* Why Choose Us Section */}
        <WhyChooseUs />
        
        {/* Testimonials Section */}
        <Testimonials />
      </main>

      {/* Floating Book Service Button */}
      <FloatingBookButton />
    </div>
  );
}

export default Home;