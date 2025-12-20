import React from 'react';

function NavigationBar({ onMenuClick }) {
  return (
    <div className="flex items-center bg-white dark:bg-gray-900 p-4 pb-2 justify-between md:hidden">
      <h2 className="text-[#111418] dark:text-gray-100 text-lg font-bold flex-1 text-center">
        TIRA AIRCON
      </h2>
      <button className="menu-btn" onClick={onMenuClick}>
        ☰
      </button>
    </div>
  );
}

export default NavigationBar;