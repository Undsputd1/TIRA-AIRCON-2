import React, { useState, useEffect } from 'react';

function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      image: 'images/AIRCON SLIDE 1.jpg',
      title: 'EXPERT AIRCON REPAIR',
      subtitle: 'Certified technicians for all AC brands and models',
      buttonText: 'Emergency Repair',
      buttonLink: '/repair'
    },
    {
      image: 'images/AIRCON SLIDE 2.jpg', 
      title: 'PROFESSIONAL MAINTENANCE',
      subtitle: 'Keep your AC running efficiently with our maintenance plans',
      buttonText: 'View Maintenance Plans',
      buttonLink: '/maintenance'
    },
    {
      image: 'images/AIRCON SLIDE 3.jpg',
      title: 'AIRCON INSTALLATION', 
      subtitle: 'Expert installation services for all types of air conditioning systems',
      buttonText: 'Learn About Installation',
      buttonLink: '/installation'
    },
    {
      image: 'images/AIRCON SLIDE 4.jpg',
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
  }, []);

  return (
    <div className="@container">
      <div className="@[480px]:p-4">
        <div className="hero-slider">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="slide-overlay"></div>
              <div className="slide-content">
                <h1 className="text-white text-4xl font-black @[480px]:text-5xl mb-4">
                  {slide.title}
                </h1>
                <h2 className="text-white text-lg @[480px]:text-xl mb-6">
                  {slide.subtitle}
                </h2>
                <button
                  onClick={() => window.location.href = slide.buttonLink}
                  className="flex items-center justify-center rounded-lg h-10 px-6 bg-[#1172d4] text-white font-bold hover:bg-[#0d5cb5] transition-all duration-300"
                >
                  {slide.buttonText}
                </button>
              </div>
            </div>
          ))}
          
          {/* Navigation Arrows */}
          <button className="slider-nav prev" onClick={prevSlide}>❮</button>
          <button className="slider-nav next" onClick={nextSlide}>❯</button>
          
          {/* Indicators */}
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
    </div>
  );
}

export default HeroSlider;