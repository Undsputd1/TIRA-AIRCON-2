import React, { useState } from 'react';
import { supabase } from '../utils/supabase'; // Add this import
import { useAuth } from '../contexts/AuthContext'; // Add this import

function ServiceBookingModal({ service, onClose }) {
  const { user } = useAuth(); // Get user if logged in
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    serviceType: service?.type || '',
    serviceTitle: service?.title || ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Build the message content
      const fullMessage = `
Service Booking Request: ${service?.title || formData.serviceTitle}
Service Type: ${service?.type || formData.serviceType}
Phone: ${formData.phone || 'Not provided'}

Message:
${formData.message}
      `.trim();

      // Save to contact_messages table
      const contactData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: `Booking Request: ${service?.title || formData.serviceTitle}`,
        message: fullMessage,
        status: 'unread',
        created_at: new Date().toISOString(),
        user_id: user?.id || null // Include user_id if logged in
      };

      console.log('Saving booking request:', contactData);

      const { error: insertError } = await supabase
        .from('contact_messages')
        .insert([contactData]);

      if (insertError) {
        console.error('Supabase insert error:', insertError);
        throw insertError;
      }

      // Show success message
      alert(`Thank you for booking ${service?.title || 'our service'}! We'll contact you soon.`);
      onClose();
      
    } catch (error) {
      console.error('Booking error:', error);
      alert('Failed to submit booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Book {service?.title}</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            disabled={loading}
          >
            ✕
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Your Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
              required
              disabled={loading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
              required
              disabled={loading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Phone *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="0912 345 6789"
              className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
              required
              disabled={loading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Service Needed</label>
            <input
              type="text"
              value={service?.title || ''}
              className="w-full rounded-lg bg-gray-100 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600"
              readOnly
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Additional Details</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us more about your aircon issue or requirements..."
              rows="3"
              className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
              disabled={loading}
            />
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 bg-[#1172d4] text-white rounded-lg font-medium hover:bg-[#0d5cb5] transition-colors disabled:bg-gray-400 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <span>Sending...</span>
                  <div className="ml-2 w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                </>
              ) : (
                'Book Service'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ServiceBookingModal;