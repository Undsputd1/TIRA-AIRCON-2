import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../utils/supabase';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import NavigationBar from '../components/NavigationBar';

function Bookings() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filter, setFilter] = useState('all');

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const loadBookings = useCallback(async () => {
    try {
      setLoading(true);
      
      let query = supabase
        .from('bookings')
        .select(`
          *,
          services:service_id (name, cost, description)
        `)
        .eq('user_id', user.id)
        .order('booking_date', { ascending: false });

      const today = new Date().toISOString().split('T')[0];
      
      if (filter === 'upcoming') {
        query = query.gte('booking_date', today);
      } else if (filter === 'past') {
        query = query.lt('booking_date', today);
      } else if (filter === 'cancelled') {
        query = query.eq('status', 'cancelled');
      }

      const { data, error } = await query;

      if (error) throw error;
      
      setBookings(data || []);
    } catch (error) {
      console.error('Error loading bookings:', error);
    } finally {
      setLoading(false);
    }
  }, [user, filter]);

  useEffect(() => {
    if (user) {
      loadBookings();
    } else {
      navigate('/login');
    }
  }, [user, navigate, loadBookings]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return '';
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${ampm}`;
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  if (loading) {
    return (
      <div className="relative">
        <Sidebar isOpen={sidebarOpen} onClose={toggleSidebar} />
        <Header onMenuClick={toggleSidebar} />
        <NavigationBar onMenuClick={toggleSidebar} />
        <div className="container mx-auto px-4 py-8 text-center">
          <div className="loading mx-auto mb-4"></div>
          <p>Loading your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <Sidebar isOpen={sidebarOpen} onClose={toggleSidebar} />
      <Header onMenuClick={toggleSidebar} />
      <NavigationBar onMenuClick={toggleSidebar} />

      <main className="flex-1 py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Bookings</h1>
            <p className="text-gray-600 dark:text-gray-300">
              View and manage your aircon service appointments
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
            >
              All Bookings
            </button>
            <button
              onClick={() => setFilter('upcoming')}
              className={`px-4 py-2 rounded-lg ${filter === 'upcoming' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setFilter('past')}
              className={`px-4 py-2 rounded-lg ${filter === 'past' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
            >
              Past
            </button>
            <button
              onClick={() => setFilter('cancelled')}
              className={`px-4 py-2 rounded-lg ${filter === 'cancelled' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}
            >
              Cancelled
            </button>
          </div>

          {bookings.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl shadow">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="text-xl font-semibold mb-2">No bookings found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {filter === 'all' 
                  ? "You haven't made any bookings yet."
                  : `No ${filter} bookings found.`
                }
              </p>
              <button
                onClick={() => navigate('/service')}
                className="bg-[#1172d4] hover:bg-[#0d5cb5] text-white px-6 py-3 rounded-lg font-medium transition-all"
              >
                Book a Service
              </button>
            </div>
          ) : (
            <div className="grid gap-4">
              {bookings.map((booking) => (
                <div 
                  key={booking.id} 
                  className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 hover:shadow-lg transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">
                          {booking.services?.name || 'Service Booking'}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                          {booking.status || 'Pending'}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 dark:text-gray-300 mt-3">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Date:</span>
                          <span>{formatDate(booking.booking_date)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Time:</span>
                          <span>{formatTime(booking.booking_time)} {booking.end_time && `- ${formatTime(booking.end_time)}`}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Customer:</span>
                          <span>{booking.customer_name || 'Not specified'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Phone:</span>
                          <span>{booking.customer_phone || 'Not specified'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Duration:</span>
                          <span>{booking.duration || 60} minutes</span>
                        </div>
                        {booking.services?.cost && (
                          <div className="flex items-center gap-2">
                            <span className="font-medium">Service Cost:</span>
                            <span>₱{booking.services.cost}</span>
                          </div>
                        )}
                      </div>

                      {booking.services?.description && (
                        <div className="mt-3">
                          <span className="font-medium text-sm">Service Details:</span>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{booking.services.description}</p>
                        </div>
                      )}

                      {booking.notes && (
                        <div className="mt-3">
                          <span className="font-medium text-sm">Your Notes:</span>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{booking.notes}</p>
                        </div>
                      )}

                      {booking.cancellation_reason && (
                        <div className="mt-3">
                          <span className="font-medium text-sm text-red-600">Cancellation Reason:</span>
                          <p className="text-sm text-red-500 dark:text-red-400 mt-1">{booking.cancellation_reason}</p>
                        </div>
                      )}
                    </div>

                    <div className="md:text-right">
                      {booking.price && (
                        <div className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                          ₱{parseFloat(booking.price).toFixed(2)}
                        </div>
                      )}
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Booked on {new Date(booking.created_at).toLocaleDateString()}
                      </div>
                      {booking.updated_at && booking.updated_at !== booking.created_at && (
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Updated on {new Date(booking.updated_at).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Bookings;