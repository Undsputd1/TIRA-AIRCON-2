import React from 'react';
import { useNavigate } from 'react-router-dom';

function ServicesGrid() {
  const navigate = useNavigate();
  
  const services = [
    {
      icon: '🔩',
      title: 'Aircon Installation',
      description: 'Professional installation for all air conditioning units, ensuring optimal performance and efficiency.',
      serviceType: 'installation',
      color: 'blue'
    },
    {
      icon: '🔄',
      title: 'Aircon Upgrade', 
      description: 'Upgrade your air conditioning systems to improve efficiency, performance, and energy savings.',
      serviceType: 'upgrade',
      color: 'green'
    },
    {
      icon: '🔧',
      title: 'Repair & Maintenance',
      description: 'Quick and reliable repair services to ensure your systems work like new with regular maintenance.',
      serviceType: 'repair',
      color: 'red'
    },
    {
      icon: '📋',
      title: 'Maintenance Plans',
      description: 'Regular maintenance plans to extend the lifespan and efficiency of your air conditioning systems.',
      serviceType: 'maintenance_plan', // Fixed: changed from 'maintenance'
      color: 'purple'
    }
  ];

  const handleServiceClick = (serviceType, serviceTitle) => {
    // Redirect to contact page with service pre-selected
    navigate('/contact', { 
      state: { 
        selectedService: serviceType,
        serviceTitle: serviceTitle
      }
    });
  };

  const getColorClass = (color) => {
    const colors = {
      blue: 'bg-blue-100 dark:bg-blue-900',
      green: 'bg-green-100 dark:bg-green-900',
      red: 'bg-red-100 dark:bg-red-900',
      purple: 'bg-purple-100 dark:bg-purple-900'
    };
    return colors[color] || colors.blue;
  };

  return (
    <main className="flex-1 py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Services Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-[#1172d4] mb-4">Our Professional Services</h1>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto text-lg">
            Explore our comprehensive range of expert air conditioning services designed to keep your environment comfortable all year round.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              onClick={() => handleServiceClick(service.serviceType, service.title)}
              className="service-card bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
            >
              <div className={`w-16 h-16 ${getColorClass(service.color)} rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform`}>
                <span className="text-2xl">{service.icon}</span>
              </div>
              <h2 className="text-xl font-bold mb-3 text-center">{service.title}</h2>
              <p className="text-gray-600 dark:text-gray-300 text-center mb-4">
                {service.description}
              </p>
              <div className="text-center">
                <span className="text-blue-600 dark:text-blue-400 font-semibold group-hover:underline">
                  Book Service →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default ServicesGrid;