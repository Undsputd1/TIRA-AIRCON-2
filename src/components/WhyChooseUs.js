import React from 'react';

function WhyChooseUs() {
  const features = [
    {
      icon: '⏱️',
      title: 'Fast Response',
      description: 'Quick service response within 24 hours for all emergencies'
    },
    {
      icon: '👨‍🔧', 
      title: 'Expert Technicians',
      description: 'Certified professionals with years of experience'
    },
    {
      icon: '💲',
      title: 'Fair Pricing', 
      description: 'Transparent pricing with no hidden fees'
    },
    {
      icon: '🔒',
      title: 'Warranty',
      description: 'Comprehensive warranty on all services and parts'
    }
  ];

  return (
    <div className="py-12 px-4 bg-white dark:bg-gray-900">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-2">Why Choose TIRA</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
          We're committed to providing the best air conditioning service experience
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">{feature.icon}</span>
              </div>
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default WhyChooseUs;