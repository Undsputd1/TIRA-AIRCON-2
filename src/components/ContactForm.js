import React, { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Show success message
    alert('Message sent successfully! We\'ll get back to you soon.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Your Name</label>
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
          <label className="block text-sm font-medium mb-2">Your Email</label>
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
          <label className="block text-sm font-medium mb-2">Subject</label>
          <input 
            type="text" 
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="What is this regarding?" 
            className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
            required 
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Your Message</label>
          <textarea 
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us how we can help you..." 
            className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 min-h-32 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
            required
          ></textarea>
        </div>

        <button 
          type="submit"
          className="w-full h-12 items-center justify-center rounded-lg bg-[#1172d4] text-white font-bold text-base hover:bg-[#0d5cb3] transition-all mt-4"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default ContactForm;