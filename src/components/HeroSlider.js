import React, { useState, useEffect } from 'react';

function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Simple array of slides with hardcoded styles
  const slides = [
    {
      style: { 
        backgroundImage: "url('/images/AIRCON SLIDE 1.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      },
      title: 'EXPERT AIRCON REPAIR',
      subtitle: 'Certified technicians for all AC brands and models',
      buttonText: 'Emergency Repair',
      buttonLink: '/repair'
    },
    {
      style: { 
        backgroundImage: "url('/images/AIRCON SLIDE 2.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      },
      title: 'PROFESSIONAL MAINTENANCE',
      subtitle: 'Keep your AC running efficiently with our maintenance plans',
      buttonText: 'View Maintenance Plans',
      buttonLink: '/maintenance'
    },
    {
      style: { 
        backgroundImage: "url('/images/AIRCON SLIDE 3.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      },
      title: 'AIRCON INSTALLATION',
      subtitle: 'Expert installation services for all types of air conditioning systems',
      buttonText: 'Learn About Installation',
      buttonLink: '/installation'
    },
    {
      style: { 
        backgroundImage: "url('/images/AIRCON SLIDE 4.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      },
      title: '24/7 EMERGENCY SERVICE',
      subtitle: "We're available round the clock for all your AC emergencies",
      buttonText: 'Call Now: (555) 123-4567',
      buttonLink: '/emergency'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

    // Auto slide
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);
  
  return (
    <div>
      <div className="hero-slider">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
            style={slide.style} // Using pre-defined style object
          >
            <div className="slide-overlay"></div>
            <div className="slide-content">
              <h1 className="text-white text-4xl font-black mb-4">
                {slide.title}
              </h1>
              <h2 className="text-white text-lg mb-6">
                {slide.subtitle}
              </h2>
              <button
                onClick={() => window.location.href = slide.buttonLink}
                className="flex items-center justify-center rounded-lg h-10 px-6 bg-blue-600 text-white font-bold hover:bg-blue-700"
              >
                {slide.buttonText}
              </button>
            </div>
          </div>
        ))}
        
        <button className="slider-nav prev" onClick={prevSlide}>❮</button>
        <button className="slider-nav next" onClick={nextSlide}>❯</button>
        
        <div className="slider-indicators">
          {slides.map((_, index) => (
            <span
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HeroSlider;