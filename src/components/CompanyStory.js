import React from 'react';

function CompanyStory() {
  return (
    <div className="py-12 px-4 bg-white dark:bg-gray-900">
      <div className="container mx-auto max-w-4xl">
        {/* Our Story Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-[#1172d4] mb-4">Our Story</h1>
          <p className="text-gray-700 dark:text-gray-300 text-lg max-w-3xl mx-auto">
            Founded in 2015, TIRA AIRCON has been providing professional air conditioning services 
            to homes and businesses across Dumaguete City and surrounding areas. What started as a 
            small family business has grown into a trusted name in aircon repair, maintenance, and installation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Mission */}
          <div className="text-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-300">
              To provide reliable, efficient, and affordable air conditioning solutions that ensure 
              our customers' comfort and satisfaction in every season.
            </p>
          </div>

          {/* Vision */}
          <div className="text-center p-6 bg-green-50 dark:bg-green-900/20 rounded-xl">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔭</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Our Vision</h3>
            <p className="text-gray-600 dark:text-gray-300">
              To be the leading air conditioning service provider in the region, known for excellence, 
              innovation, and unparalleled customer service.
            </p>
          </div>

          {/* Values */}
          <div className="text-center p-6 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💎</span>
            </div>
            <h3 className="text-xl font-bold mb-3">Our Values</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Integrity, professionalism, quality workmanship, and customer-first approach guide 
              everything we do.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-center mb-8">Why Choose TIRA AIRCON?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <span className="text-blue-600 text-xl">✓</span>
              <div>
                <h4 className="font-semibold">Certified Technicians</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">All our technicians are certified and regularly trained</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-blue-600 text-xl">✓</span>
              <div>
                <h4 className="font-semibold">Quality Parts</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">We use only genuine and high-quality replacement parts</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-blue-600 text-xl">✓</span>
              <div>
                <h4 className="font-semibold">Fast Response</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Quick service response within 24 hours for emergencies</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-blue-600 text-xl">✓</span>
              <div>
                <h4 className="font-semibold">Warranty Included</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm">Comprehensive warranty on all services and parts</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyStory;