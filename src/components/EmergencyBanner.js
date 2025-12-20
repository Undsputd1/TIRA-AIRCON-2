import React from 'react';

function EmergencyBanner() {
  const handleEmergencyCall = () => {
    window.location.href = 'tel:9156171197';
  };

  return (
    <div className="mt-12 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
      <div className="flex items-center justify-center mb-4">
        <span className="text-2xl mr-3">🚨</span>
        <h3 className="text-xl font-bold text-red-800 dark:text-red-200">24/7 Emergency Service</h3>
      </div>
      <p className="text-red-700 dark:text-red-300 mb-4">
        Need immediate assistance? We're available round the clock for emergency AC repairs.
      </p>
      <button 
        onClick={handleEmergencyCall}
        className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-all"
      >
        Call Emergency Line: 9156171197
      </button>
    </div>
  );
}

export default EmergencyBanner;