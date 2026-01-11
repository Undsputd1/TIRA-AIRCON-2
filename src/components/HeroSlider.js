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
      buttonText: 'Repair',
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
      buttonText: 'Call Now: 09156171197',
      buttonLink: '/emergency'
    }
  ];

  const nextSlide = React.useCallback(() => {
  setCurrentSlide((prev) => (prev + 1) % slides.length);
}, [slides.length]);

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
        
        <button className="slider-nav prev" onClick={prevSlide}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
            <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
          </svg>
        </button>
        <button className="slider-nav next" onClick={nextSlide}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
            <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,68.49a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
          </svg>
        </button>
        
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

