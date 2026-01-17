import React from 'react';
import { NavLink } from 'react-router-dom';

const AdminSidebar = ({ isOpen, onClose }) => {
  const menuItems = [
    { path: '/admin-dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/admin/contacts', icon: '📧', label: 'Contact Messages' }, // ADD THIS
    { path: '/admin/services', icon: '🛠️', label: 'Manage Services' },
    { path: '/admin/users', icon: '👥', label: 'Manage Users' },
    { path: '/admin/bookings', icon: '📅', label: 'Bookings' },
    { path: '/admin/reports', icon: '📈', label: 'Reports' },
    { path: '/admin/settings', icon: '⚙️', label: 'Settings' },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 shadow-xl z-40
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
        md:static md:h-screen
      `}>
        {/* Sidebar Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/images/TIRALOGO.png" alt="TIRA Logo" className="h-8" />
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                TIRA Admin
              </h2>
            </div>
            <button
              onClick={onClose}
              className="md:hidden text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              ✕
            </button>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Administrator Panel
          </p>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <div className="space-y-2">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin-dashboard'}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                  ${isActive 
                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300' 
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }
                `}
                onClick={() => window.innerWidth < 768 && onClose()}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </NavLink>
            ))}
          </div>

          {/* Divider */}
          <div className="my-6 border-t border-gray-200 dark:border-gray-700"></div>

          {/* Quick Stats */}
          <div className="px-4">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3">
              QUICK STATS
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Online Users</span>
                <span className="text-sm font-semibold text-green-600">24</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Today's Bookings</span>
                <span className="text-sm font-semibold text-blue-600">8</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Pending Tasks</span>
                <span className="text-sm font-semibold text-amber-600">3</span>
              </div>
            </div>
          </div>

          {/* Logout */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
            <NavLink
              to="/profile"
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
            >
              <span className="text-xl">👤</span>
              <span className="font-medium">Back to Profile</span>
            </NavLink>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default AdminSidebar;