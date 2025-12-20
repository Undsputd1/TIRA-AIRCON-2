import React from 'react';

function BottomNav() {
  const navItems = [
    { icon: '🏠', label: 'Home', href: '/' },
    { icon: '⚙️', label: 'Services', href: '/service' },
    { icon: '🔧', label: 'Maintenance', href: '/maintenance' },
    { icon: '☎️', label: 'Contact', href: '/contact' },
    { icon: '👤', label: 'Profile', href: '/profile' }
  ];

  return (
    <div className="bottom-nav">
      <div className="flex gap-2 border-t border-[#f0f2f4] bg-white dark:bg-gray-900 px-4 pb-3 pt-2">
        {navItems.map((item, index) => (
          <a
            key={index}
            href={item.href}
            className={`flex flex-1 flex-col items-center gap-1 ${
              item.href === '/' 
                ? 'text-[#111418] dark:text-gray-100 cursor-default' 
                : 'text-[#617589] dark:text-gray-400 hover:text-[#1172d4]'
            }`}
          >
            <div className="flex h-8 items-center justify-center">{item.icon}</div>
            <p className="text-xs font-medium leading-normal">{item.label}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

export default BottomNav;