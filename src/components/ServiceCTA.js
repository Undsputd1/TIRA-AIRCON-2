import React from 'react';

function ServiceCTA() {
  return (
    <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-center text-white">
      <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
      <p className="mb-6 max-w-2xl mx-auto">
        Contact us today to schedule your service or get a free consultation for your air conditioning needs.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          onClick={() => window.location.href = '/contact'}
          className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all"
        >
          Contact Us
        </button>
        <button 
          onClick={() => window.location.href = 'tel:9156171197'}
          className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all"
        >
          Call Now: 9156171197
        </button>
      </div>
    </div>
  );
}

export default ServiceCTA;