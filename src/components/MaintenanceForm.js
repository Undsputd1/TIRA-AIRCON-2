import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { supabase } from '../utils/supabase';
import MaintenanceSummary from './MaintenanceSummary';

function MaintenanceForm() {
  const { user } = useAuth();
  const { success, error } = useNotification();
  const [selectedServiceId, setSelectedServiceId] = useState(''); // Changed from selectedService
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [services, setServices] = useState([]); // Load actual services from DB

  // Load services from database
  useEffect(() => {
    const loadServices = async () => {
      const { data, serviceError } = await supabase
        .from('services')
        .select('id, name, cost, description')
        .order('name');
      
      if (serviceError) {
        console.error('Error loading services:', serviceError);
        error('Failed to load services');
      } else if (data) {
        setServices(data);
      }
    };
    
    loadServices();
  }, [error]);

  const timeSlots = [
    '08:00:00', '09:00:00', '10:00:00', '11:00:00', 
    '12:00:00', '13:00:00', '14:00:00', '15:00:00', 
    '16:00:00', '17:00:00'
  ];

  const handleSchedule = async (e) => {
    e.preventDefault();
    
    if (!selectedServiceId || !selectedDate || !selectedTime) {
      error('Please fill in all required fields.');
      return;
    }

    if (!user) {
      error('You must be logged in to schedule maintenance.');
      return;
    }

    setLoading(true);
    try {
      // Get selected service details
      const selectedService = services.find(s => s.id === selectedServiceId);
      
      const bookingData = {
        user_id: user.id,
        service_id: selectedServiceId,  // ✅ Use service_id, not service_type
        booking_date: selectedDate,      // ✅ Correct column name
        booking_time: selectedTime,      // ✅ Correct column name
        notes: notes,
        status: 'pending',               // ✅ lowercase to match schema
        customer_name: user.user_metadata?.full_name || '',
        customer_email: user.email || '',
        // Optional: set price based on service cost
        price: selectedService?.cost || null,
        created_at: new Date().toISOString()
      };

      console.log('Creating booking with data:', bookingData);

      const { error: insertError } = await supabase
        .from('bookings')
        .insert([bookingData]);

      if (insertError) {
        console.error('Supabase insert error:', insertError);
        throw insertError;
      }

      success('Maintenance scheduled successfully! Check your email for confirmation.');
      
      // Reset form
      setSelectedServiceId('');
      setSelectedDate('');
      setSelectedTime('');
      setNotes('');
      
    } catch (err) {
      console.error('Schedule error:', err);
      error('Failed to schedule maintenance: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Format time for display (HH:MM:SS to HH:MM AM/PM)
  const formatTimeForDisplay = (time) => {
    if (!time) return '';
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${ampm}`;
  };

  // Get selected service object
  const getSelectedService = () => {
    return services.find(s => s.id === selectedServiceId);
  };

  return (
    <main className="flex-1 py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Maintenance Benefits */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-[#1172d4] mb-4">Professional Maintenance Services</h1>
          <p className="text-gray-700 dark:text-gray-300 max-w-2xl mx-auto text-lg">
            Regular maintenance extends the lifespan of your air conditioning system and ensures optimal performance.
          </p>
        </div>

        {/* Maintenance Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6">Schedule Maintenance</h2>
            
            <form onSubmit={handleSchedule} className="space-y-4">
              {/* Service Selection */}
              <div>
                <label className="block text-sm font-medium mb-2">Maintenance Service *</label>
                <select 
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
                  required
                >
                  <option value="">Select Service</option>
                  {services.map(service => (
                    <option key={service.id} value={service.id}>
                      {service.name} {service.cost ? `(₱${parseFloat(service.cost).toFixed(2)})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Selection */}
              <div>
                <label className="block text-sm font-medium mb-2">Preferred Date *</label>
                <input 
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]} // Can't select past dates
                  className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
                  required
                />
              </div>

              {/* Time Selection */}
              <div>
                <label className="block text-sm font-medium mb-2">Preferred Time *</label>
                <select 
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 h-12 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
                  required
                >
                  <option value="">Select Time</option>
                  {timeSlots.map(time => (
                    <option key={time} value={time}>
                      {formatTimeForDisplay(time)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-sm font-medium mb-2">Additional Notes</label>
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any specific issues or requirements (e.g., specific room, unusual noises, etc.)" 
                  className="w-full rounded-lg bg-gray-50 dark:bg-gray-700 min-h-32 p-4 text-base text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 border border-gray-200 dark:border-gray-600"
                />
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full h-12 items-center justify-center rounded-lg bg-[#1172d4] text-white font-bold text-base hover:bg-[#0d5cb5] disabled:bg-gray-400 transition-all mt-4"
              >
                {loading ? 'Scheduling...' : 'Schedule Maintenance'}
              </button>
            </form>
          </div>

          {/* Summary & Benefits Section */}
          <MaintenanceSummary 
            selectedService={getSelectedService()}
            selectedDate={selectedDate}
            selectedTime={selectedTime ? formatTimeForDisplay(selectedTime) : ''}
          />
        </div>

        {/* Loading indicator for services */}
        {services.length === 0 && !loading && (
          <div className="text-center mt-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Loading available services...</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default MaintenanceForm;