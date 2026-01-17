import React, { useState, useEffect } from 'react';
import { supabase } from '../../utils/supabase';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [toast, setToast] = useState({ show: false, message: '', error: false });
  const [editingBooking, setEditingBooking] = useState(null);
  const [services, setServices] = useState([]);

  // Toast notification
  const showToast = (message, isError = false) => {
    setToast({ show: true, message, error: isError });
    setTimeout(() => setToast({ show: false, message: '', error: false }), 3000);
  };

  // Load services for dropdown
  useEffect(() => {
    const loadServices = async () => {
      try {
        const { data, error } = await supabase
          .from('services')
          .select('id, name, cost')
          .order('name');
        
        if (error) throw error;
        setServices(data || []);
      } catch (error) {
        console.error('Error loading services:', error);
      }
    };
    
    loadServices();
  }, []);

  // Load bookings
  useEffect(() => {
    const loadBookings = async () => {
      try {
        setLoading(true);
        
        const { data, error } = await supabase
          .from('bookings')
          .select(`
            *,
            profiles (
              full_name,
              email
            ),
            services (
              name,
              cost
            )
          `)
          .order('booking_date', { ascending: false });

        if (error) throw error;
        
        console.log('Loaded bookings:', data);
        setBookings(data || []);
        
      } catch (error) {
        console.error('Error loading bookings:', error);
        showToast('Failed to load bookings', true);
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, []);

  // Filter bookings
  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') {
      const bookingDate = new Date(booking.booking_date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return bookingDate >= today && booking.status !== 'cancelled';
    }
    if (filter === 'completed') return booking.status === 'completed';
    if (filter === 'cancelled') return booking.status === 'cancelled';
    if (filter === 'pending') return booking.status === 'pending' || !booking.status;
    return true;
  });

  // Update booking status
  const updateBookingStatus = async (bookingId, newStatus) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: newStatus })
        .eq('id', bookingId);

      if (error) throw error;

      showToast(`Booking status updated to ${newStatus}`);
      
      setBookings(prev => prev.map(booking => 
        booking.id === bookingId ? { ...booking, status: newStatus } : booking
      ));
      
    } catch (error) {
      console.error('Error updating booking:', error);
      showToast('Failed to update booking', true);
    }
  };

  // Delete booking
  const deleteBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      try {
        const { error } = await supabase
          .from('bookings')
          .delete()
          .eq('id', bookingId);

        if (error) throw error;

        showToast('Booking deleted successfully');
        
        setBookings(prev => prev.filter(booking => booking.id !== bookingId));
        
      } catch (error) {
        console.error('Error deleting booking:', error);
        showToast('Failed to delete booking', true);
      }
    }
  };

  // Start editing booking
  const startEditBooking = (booking) => {
    setEditingBooking({ 
      ...booking,
      service_id: booking.service_id || ''
    });
  };

  // Save edited booking
  const saveEditBooking = async () => {
    if (!editingBooking) return;

    try {
      const updateData = {
        service_id: editingBooking.service_id,
        booking_date: editingBooking.booking_date,
        booking_time: editingBooking.booking_time,
        notes: editingBooking.notes || null,
        status: editingBooking.status || 'pending',
        customer_name: editingBooking.customer_name,
        customer_email: editingBooking.customer_email,
        customer_phone: editingBooking.customer_phone,
        price: editingBooking.price
      };

      const { error } = await supabase
        .from('bookings')
        .update(updateData)
        .eq('id', editingBooking.id);

      if (error) throw error;

      showToast('Booking updated successfully');
      
      const { data } = await supabase
        .from('bookings')
        .select(`
          *,
          profiles (
            full_name,
            email
          ),
          services (
            name,
            cost
          )
        `)
        .eq('id', editingBooking.id)
        .single();

      if (data) {
        setBookings(prev => prev.map(booking => 
          booking.id === editingBooking.id ? data : booking
        ));
      }
      
      setEditingBooking(null);
      
    } catch (error) {
      console.error('Error updating booking:', error);
      showToast('Failed to update booking', true);
    }
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingBooking(null);
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get status badge color
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  // Calculate statistics
  const stats = {
    total: bookings.length,
    upcoming: bookings.filter(b => {
      const bookingDate = new Date(b.booking_date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return bookingDate >= today && b.status !== 'cancelled';
    }).length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
    today: bookings.filter(b => {
      const bookingDate = new Date(b.booking_date).toDateString();
      const today = new Date().toDateString();
      return bookingDate === today;
    }).length
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white min-h-screen transition-colors duration-300">
      {/* Toast Notification */}
      {toast.show && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 ${
          toast.error ? 'bg-red-600 text-white' : 'bg-green-600 text-white'
        }`}>
          {toast.message}
        </div>
      )}

      <main className="p-8">
        <header className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Bookings Management</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage and monitor all booking appointments</p>
            </div>
            <select 
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Bookings</option>
              <option value="upcoming">Upcoming</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Bookings</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.upcoming}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Upcoming</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.completed}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.cancelled}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Cancelled</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">{stats.today}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Today</div>
          </div>
        </div>

        {/* Bookings Table */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-2 text-gray-600 dark:text-gray-400">Loading bookings...</p>
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="p-8 text-center text-gray-600 dark:text-gray-400">
              No bookings found for the selected filter.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="py-4 px-6 text-left font-semibold">Customer</th>
                    <th className="py-4 px-6 text-left font-semibold">Service</th>
                    <th className="py-4 px-6 text-left font-semibold">Date & Time</th>
                    <th className="py-4 px-6 text-left font-semibold">Status</th>
                    <th className="py-4 px-6 text-left font-semibold">Created</th>
                    <th className="py-4 px-6 text-left font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((booking) => (
                    <React.Fragment key={booking.id}>
                      {editingBooking?.id === booking.id ? (
                        <tr className="bg-blue-50 dark:bg-blue-900/20 border-t border-gray-200 dark:border-gray-700">
                          <td className="py-4 px-6">
                            <div className="font-medium">{booking.profiles?.full_name || '—'}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {booking.profiles?.email || '—'}
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <select
                              value={editingBooking.service_id || ''}
                              onChange={(e) => setEditingBooking(prev => ({ 
                                ...prev, 
                                service_id: e.target.value 
                              }))}
                              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded 
                                bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            >
                              <option value="">Select Service</option>
                              {services.map(service => (
                                <option key={service.id} value={service.id}>
                                  {service.name} (₱{service.cost})
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-4 px-6">
                            <div className="space-y-2">
                              <input
                                type="date"
                                value={editingBooking.booking_date || ''}
                                onChange={(e) => setEditingBooking(prev => ({ 
                                  ...prev, 
                                  booking_date: e.target.value 
                                }))}
                                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded 
                                  bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                              />
                              <input
                                type="time"
                                value={editingBooking.booking_time || ''}
                                onChange={(e) => setEditingBooking(prev => ({ 
                                  ...prev, 
                                  booking_time: e.target.value 
                                }))}
                                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded 
                                  bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                              />
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <select
                              value={editingBooking.status || 'pending'}
                              onChange={(e) => setEditingBooking(prev => ({ 
                                ...prev, 
                                status: e.target.value 
                              }))}
                              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded 
                                bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="completed">Completed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="py-4 px-6 text-gray-600 dark:text-gray-400">
                            {formatDate(booking.created_at)}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex gap-2">
                              <button
                                onClick={saveEditBooking}
                                className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
                              >
                                Save
                              </button>
                              <button
                                onClick={cancelEdit}
                                className="px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        <tr className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
                          <td className="py-4 px-6">
                            <div className="flex items-center">
                              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm mr-3">
                                {booking.profiles?.full_name?.charAt(0)?.toUpperCase() || 
                                 booking.profiles?.email?.charAt(0)?.toUpperCase() || 'U'}
                              </div>
                              <div>
                                <div className="font-medium text-gray-900 dark:text-white">
                                  {booking.profiles?.full_name || booking.customer_name || '—'}
                                </div>
                                <div className="text-sm text-gray-600 dark:text-gray-400">
                                  {booking.profiles?.email || booking.customer_email || '—'}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <div>
                              <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                {booking.services?.name || `Service ID: ${booking.service_id || 'N/A'}`}
                              </span>
                              {booking.services?.cost && (
                                <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                  Cost: ₱{booking.services.cost}
                                </div>
                              )}
                              {booking.price && booking.services?.cost && booking.price !== booking.services.cost && (
                                <div className="text-xs text-amber-600 dark:text-amber-400 mt-1">
                                  Final Price: ₱{booking.price}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <div className="font-medium text-gray-900 dark:text-white">
                              {formatDate(booking.booking_date)}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {booking.booking_time || '—'}
                              {booking.end_time && ` - ${booking.end_time}`}
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                                {booking.status || 'pending'}
                              </span>
                              <select
                                value={booking.status || 'pending'}
                                onChange={(e) => updateBookingStatus(booking.id, e.target.value)}
                                className="text-xs border border-gray-300 dark:border-gray-600 rounded 
                                  bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-600 dark:text-gray-400">
                            {formatDate(booking.created_at)}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex gap-2">
                              <button
                                onClick={() => startEditBooking(booking)}
                                className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => deleteBooking(booking.id)}
                                className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Export Data</h3>
          <div className="flex gap-4">
            <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
              Export as CSV
            </button>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
              Export as PDF
            </button>
            <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors">
              Print Report
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Bookings;