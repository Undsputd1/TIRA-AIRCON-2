import React from 'react';

function ContactInfo() {
  const contactItems = [
    {
      icon: '☎️',
      title: 'Phone',
      info: '9156171197',
      action: 'tel:9156171197',
      actionText: 'Call Now',
      color: 'blue'
    },
    {
      icon: '✉️',
      title: 'Email',
      info: 'tiraaircon@gmail.com',
      action: 'mailto:tiraaircon@gmail.com',
      actionText: 'Send Email',
      color: 'green'
    },
    {
      icon: '📍',
      title: 'Address',
      info: 'Kagawasan St, Dumaguete City',
      action: 'https://maps.google.com/?q=Kagawasan+St,+Dumaguete+City',
      actionText: 'View on Map',
      color: 'purple'
    },
    {
      icon: '🕒',
      title: 'Business Hours',
      info: [
        'Monday - Friday: 8:00 AM - 6:00 PM',
        'Saturday: 9:00 AM - 4:00 PM',
        'Sunday: Emergency Services Only'
      ],
      color: 'yellow'
    }
  ];

  const getColorClass = (color) => {
    const colors = {
      blue: 'bg-blue-100 dark:bg-blue-900',
      green: 'bg-green-100 dark:bg-green-900',
      purple: 'bg-purple-100 dark:bg-purple-900',
      yellow: 'bg-yellow-100 dark:bg-yellow-900'
    };
    return colors[color] || colors.blue;
  };

  const handleAction = (item) => {
    if (item.action) {
      if (item.action.startsWith('http')) {
        window.open(item.action, '_blank');
      } else {
        window.location.href = item.action;
      }
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
      
      {contactItems.map((item, index) => (
        <div key={index} className="service-card bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
          <div className="flex items-center gap-4">
            <div className={`flex items-center justify-center rounded-lg ${getColorClass(item.color)} shrink-0 size-12`}>
              <span className="text-xl">{item.icon}</span>
            </div>
            <div className="flex flex-col justify-center flex-1">
              <p className="text-lg font-semibold">{item.title}</p>
              {Array.isArray(item.info) ? (
                <div className="text-gray-600 dark:text-gray-300 text-sm">
                  {item.info.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 dark:text-gray-300">{item.info}</p>
              )}
              {item.action && (
                <button 
                  onClick={() => handleAction(item)}
                  className="text-blue-600 dark:text-blue-400 text-sm mt-1 text-left hover:underline"
                >
                  {item.actionText}
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ContactInfo;