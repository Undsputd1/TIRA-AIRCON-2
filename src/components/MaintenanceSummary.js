import React from 'react';

function MaintenanceSummary({ selectedService, selectedDate, selectedTime }) {
  const services = {
    'regular': 'Regular Maintenance',
    'comprehensive': 'Comprehensive Tune-up', 
    'seasonal': 'Seasonal Check-up',
    'emergency': 'Emergency Maintenance'
  };

  const prices = {
    'regular': '₱1,500',
    'comprehensive': '₱2,500',
    'seasonal': '₱3,500',
    'emergency': '₱2,000'
  };

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600">
        <h3 className="font-semibold text-lg mb-4 flex items-center">
          <span className="mr-2">📅</span> Maintenance Summary
        </h3>
        <div className="space-y-3">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Service Type:</p>
            <p className="font-medium">
              {selectedService ? services[selectedService] : '—'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Date:</p>
            <p className="font-medium">
              {selectedDate ? new Date(selectedDate).toLocaleDateString() : '—'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Time:</p>
            <p className="font-medium">
              {selectedTime || '—'}
            </p>
          </div>
          {selectedService && (
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Price:</p>
              <p className="font-medium text-green-600 dark:text-green-400">
                {prices[selectedService]}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Benefits Card */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
        <h3 className="font-semibold text-lg mb-4 flex items-center">
          <span className="mr-2">✅</span> Maintenance Benefits
        </h3>
        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
          <li className="flex items-center">
            <span className="mr-2">•</span> Extends system lifespan by 40%
          </li>
          <li className="flex items-center">
            <span className="mr-2">•</span> Improves energy efficiency by 15-20%
          </li>
          <li className="flex items-center">
            <span className="mr-2">•</span> Prevents costly emergency repairs
          </li>
          <li className="flex items-center">
            <span className="mr-2">•</span> Maintains optimal air quality
          </li>
          <li className="flex items-center">
            <span className="mr-2">•</span> Preserves manufacturer warranty
          </li>
        </ul>
      </div>

      {/* Maintenance Packages */}
      <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
        <h3 className="font-semibold text-lg mb-4 flex items-center">
          <span className="mr-2">💎</span> Maintenance Packages
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span>Regular Maintenance</span>
            <span className="font-semibold">₱1,500</span>
          </div>
          <div className="flex justify-between">
            <span>Comprehensive Tune-up</span>
            <span className="font-semibold">₱2,500</span>
          </div>
          <div className="flex justify-between">
            <span>Seasonal Package</span>
            <span className="font-semibold">₱3,500</span>
          </div>
          <div className="flex justify-between">
            <span>Annual Contract</span>
            <span className="font-semibold">₱12,000/yr</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MaintenanceSummary;