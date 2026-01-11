import React from 'react';

function Testimonials() {
  const testimonials = [];

  return (
    <div className="py-12 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-2">What Our Customers Say</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto">
          Real customer reviews coming soon - share your experience with TIRA AC Services
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.length === 0 ? (
            <div className="col-span-full text-center text-gray-500">
              <p>No reviews yet. Be the first to share your experience!</p>
            </div>
          ) : (
            testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white dark:bg-gray-700 rounded-xl p-6 shadow-md">
              <div className="flex items-center mb-4">
                <span className="text-yellow-400 text-2xl">{testimonial.rating}</span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {testimonial.text}
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Testimonials;