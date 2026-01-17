import React from 'react';
import { useNavigate } from 'react-router-dom';

function ServicesSection() {
  const navigate = useNavigate();
  
  const services = [
    {
      icon: '🔧',
      title: 'AC Repair',
      description: 'Fast and reliable repair services for all AC issues, from minor fixes to major problems.',
      color: 'blue',
      link: '/service' // Goes to Service page
    },
    {
      icon: '⚙️', 
      title: 'Maintenance',
      description: 'Regular maintenance services to keep your AC running efficiently and extend its lifespan.',
      color: 'green',
      link: '/maintenance' // Goes to Maintenance page
    },
    {
      icon: '🔍',
      title: 'Installation', 
      description: 'Professional installation of new air conditioning systems tailored to your space and needs.',
      color: 'red',
      link: '/service' // Goes to Service page (or could be specific)
    }
  ];

  const handleLearnMore = (link) => {
    navigate(link);
  };

  const getColorClass = (color) => {
    const colors = {
      blue: 'bg-blue-100 dark:bg-blue-900',
      green: 'bg-green-100 dark:bg-green-900', 
      red: 'bg-red-100 dark:bg-red-900'
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="py-12 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-2">Our Services</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
          Professional air conditioning services to keep your environment comfortable all year round
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="service-card bg-white dark:bg-gray-700 rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300">
              <div className={`w-12 h-12 ${getColorClass(service.color)} rounded-lg flex items-center justify-center mb-4`}>
                <span className="text-2xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {service.description}
              </p>
              <button 
                onClick={() => handleLearnMore(service.link)}
                className="text-blue-600 dark:text-blue-400 font-medium hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition-colors"
              >
                Learn more →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ServicesSection;