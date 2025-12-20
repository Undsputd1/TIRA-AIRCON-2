import React from 'react';

function TeamSection() {
  const teamMembers = [
    {
      name: 'Juan Dela Cruz',
      role: 'Founder & Lead Technician',
      experience: '15+ years in HVAC industry',
      specialty: 'AC Installation & Complex Repairs',
      avatar: '👨‍🔧'
    },
    {
      name: 'Maria Santos',
      role: 'Service Manager',
      experience: '10+ years in customer service',
      specialty: 'Maintenance Plans & Client Relations',
      avatar: '👩‍💼'
    },
    {
      name: 'Carlos Reyes',
      role: 'Senior Technician',
      experience: '8+ years in AC repair',
      specialty: 'Emergency Repairs & Troubleshooting',
      avatar: '👨‍🔧'
    },
    {
      name: 'Ana Lopez',
      role: 'Customer Support',
      experience: '5+ years in technical support',
      specialty: 'Scheduling & Customer Assistance',
      avatar: '👩‍💻'
    }
  ];

  const stats = [
    { number: '2,500+', label: 'Happy Customers' },
    { number: '8+', label: 'Years Experience' },
    { number: '24/7', label: 'Emergency Service' },
    { number: '100%', label: 'Satisfaction Guarantee' }
  ];

  return (
    <div className="py-12 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto max-w-6xl">
        {/* Team Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-[#1172d4] mb-4">Meet Our Team</h2>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Our dedicated team of certified professionals is committed to providing you with 
            the best air conditioning service experience.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white dark:bg-gray-700 rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all">
              <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                {member.avatar}
              </div>
              <h3 className="text-lg font-bold mb-2">{member.name}</h3>
              <p className="text-blue-600 dark:text-blue-400 font-semibold mb-2">{member.role}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{member.experience}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{member.specialty}</p>
            </div>
          ))}
        </div>

        {/* Statistics */}
        <div className="bg-white dark:bg-gray-700 rounded-xl p-8 shadow-md">
          <h3 className="text-2xl font-bold text-center mb-8">Our Achievements</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-[#1172d4] mb-2">{stat.number}</div>
                <div className="text-gray-600 dark:text-gray-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Ready to Experience Quality Service?</h2>
          <p className="mb-6 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust TIRA AIRCON for all their air conditioning needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => window.location.href = '/contact'}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all"
            >
              Contact Us Today
            </button>
            <button 
              onClick={() => window.location.href = '/service'}
              className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all"
            >
              View Our Services
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeamSection;