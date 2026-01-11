// Example: How to use notifications in any component

import { useNotification } from '../contexts/NotificationContext';

function MyComponent() {
  const { success, error, warning, info } = useNotification();

  const handleSave = async () => {
    try {
      // Do something
      success('Profile saved successfully!');
    } catch (err) {
      error('Failed to save profile');
    }
  };

  return (
    <div>
      <button onClick={() => success('Success!')}>Success</button>
      <button onClick={() => error('Error occurred!')}>Error</button>
      <button onClick={() => warning('Warning!')}>Warning</button>
      <button onClick={() => info('Info message!')}>Info</button>
    </div>
  );
}
