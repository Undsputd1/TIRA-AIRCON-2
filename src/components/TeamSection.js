import React from 'react';

function TeamSection() {
  return (
    <div className="py-12 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto max-w-6xl">
        {/* Team Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-[#1172d4] mb-4">Meet Our Team</h2>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            {/* Team description will be added here */}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Team member cards will be added here */}
        </div>

        {/* Statistics */}
        <div className="bg-white dark:bg-gray-700 rounded-xl p-8 shadow-md">
          <h3 className="text-2xl font-bold text-center mb-8">Our Achievements</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Statistics will be added here */}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Ready to Experience Quality Service?</h2>
          <p className="mb-6 max-w-2xl mx-auto">
            {/* Call to action text will be added here */}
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