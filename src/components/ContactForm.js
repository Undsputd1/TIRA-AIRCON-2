import React, { useState, useEffect, useMemo } from 'react';
import { useNotification } from '../contexts/NotificationContext';
import { supabase } from '../utils/supabase';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext'; // Import auth context

function ContactForm() {
  const { success, error } = useNotification();
  const { user } = useAuth(); // Get current user if logged in
  const location = useLocation();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    service_type: '', // This will be stored in the message
    phone: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [selectedServiceFromLink, setSelectedServiceFromLink] = useState(null);

  // Available services for dropdown (UI only)
  const services = useMemo(() => [
    { value: '', label: 'Select a service type' },
    { value: 'installation', label: 'Aircon Installation' },
    { value: 'upgrade', label: 'Aircon Upgrade' },
    { value: 'repair', label: 'Repair & Maintenance' },
    { value: 'maintenance_plan', label: 'Maintenance Plan' },
    { value: 'general_inquiry', label: 'General Inquiry' },
    { value: 'quote_request', label: 'Request Quote' },
    { value: 'emergency', label: 'Emergency Repair' }
  ], []);

  // Check if coming from ServicesGrid with a service selected
  useEffect(() => {
    if (location.state?.selectedService && location.state?.serviceTitle) {
      const serviceValue = location.state.selectedService;
      const serviceLabel = services.find(s => s.value === serviceValue)?.label || location.state.serviceTitle;
      
      setSelectedServiceFromLink({
        value: serviceValue,
        label: serviceLabel
      });
      
      // Auto-fill the service type
      setFormData(prev => ({
        ...prev,
        service_type: serviceValue,
        subject: `Inquiry about ${serviceLabel}`
      }));
    }
  }, [location.state, services]);

  // Auto-fill name and email if user is logged in
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.user_metadata?.full_name || prev.name,
        email: user.email || prev.email
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      error('Please fill in all required fields.');
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      error('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      // Build the full message including service info
      const serviceLabel = services.find(s => s.value === formData.service_type)?.label || formData.service_type || 'General Inquiry';
      
      const fullMessage = `
Service Interest: ${serviceLabel}
Subject: ${formData.subject || 'No subject provided'}
Phone: ${formData.phone || 'Not provided'}

Message:
${formData.message}
      `.trim();

      // Create contact message entry
      const contactData = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject?.trim() || 'Contact Form Submission',
        message: fullMessage,
        status: 'unread',
        created_at: new Date().toISOString(),
        user_id: user?.id || null // Include user_id if logged in
      };

      console.log('Saving contact message:', contactData);

      // ✅ FIXED: Removed unused 'data' variable
      const { insertError } = await supabase
        .from('contact_messages')
        .insert([contactData])
        .select(); // Return the inserted data

      if (insertError) {
        console.error('Supabase insert error:', insertError);
        throw insertError;
      }

      success('Message sent successfully! We\'ll get back to you soon.');
      
      // Reset form
      setFormData({
        name: user?.user_metadata?.full_name || '',
        email: user?.email || '',
        subject: '',
        message: '',
        service_type: '',
        phone: ''
      });
      
      // Clear the selected service from link
      setSelectedServiceFromLink(null);
      
      // If admin is logged in, offer to view messages
      if (user?.role === 'admin') {
        setTimeout(() => {
          if (window.confirm('Go to messages dashboard to see new contact messages?')) {
            navigate('/admin/contacts');
          }
        }, 1000);
      }
      
    } catch (err) {
      console.error('Contact form error:', err);
      error('Failed to send message: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
      
      {/* Show notification if coming from ServicesGrid */}
      {selectedServiceFromLink && (
        <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-500 rounded">
          <p className="text-blue-800 dark:text-blue-200 font-medium">
            You're inquiring about: <span className="font-bold">{selectedServiceFromLink.label}</span>
          </p>
          <p className="text-sm text-blue-600 dark:text-blue-300 mt-1">
            We've pre-filled the service type for you. Just add your details below.
          </p>
        </div>
      )}

      {/* User info notice if logged in */}
      {user && (
        <div className="mb-6 p-3 bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 rounded">
          <p className="text-green-800 dark:text-green-200 text-sm">
            <span className="font-medium">Signed in as:</span> {user.email}
          </p>
          <p className="text-green-700 dark:text-green-300 text-xs mt-1">
            Your name and email have been auto-filled.
          </p>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Your Name *</label>
          <input 
            type="text" 
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name" 
            className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
            required 
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Your Email *</label>
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email address" 
            className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
            required 
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Phone Number</label>
          <input 
            type="tel" 
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number (optional)" 
            className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
          />
        </div>

        {/* Service Type Dropdown */}
        <div>
          <label className="block text-sm font-medium mb-2">Service Type</label>
          <select 
            name="service_type"
            value={formData.service_type}
            onChange={handleChange}
            className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
          >
            {services.map((service) => (
              <option key={service.value} value={service.value}>
                {service.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Subject</label>
          <input 
            type="text" 
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="What is this regarding?" 
            className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Your Message *</label>
          <textarea 
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us more about your aircon needs..." 
            className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 min-h-32 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
            required
          ></textarea>
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full h-12 rounded-lg bg-[#1172d4] text-white font-bold hover:bg-[#0d5cb5] disabled:bg-gray-400 transition-all flex items-center justify-center"
        >
          {loading ? (
            <>
              <span>Sending...</span>
              <div className="ml-2 w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            </>
          ) : (
            'Send Message'
          )}
        </button>
      </form>

      {/* Contact Info */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <h3 className="font-medium text-gray-900 dark:text-white mb-2">Other Ways to Contact Us</h3>
        <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
          <li>📧 Email: support@tira-aircon.com</li>
          <li>📞 Phone: (02) 1234-5678</li>
          <li>🏢 Address: 123 Aircon Street, Quezon City</li>
          <li>⏰ Hours: Mon-Fri 8:00 AM - 6:00 PM</li>
        </ul>
      </div>
    </div>
  );
}

export default ContactForm;