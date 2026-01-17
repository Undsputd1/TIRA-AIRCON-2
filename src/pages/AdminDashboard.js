import React, { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';

function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState({
    totalServices: 0,
    totalUsers: 0,
    totalBookings: 0,
    todayBookings: 0,
    unreadContacts: 0 // Add this for contact messages
  });
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  useEffect(() => {
    // Check admin session + role
    const checkAdmin = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error || !session || !session.user) {
        navigate('/login');
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', session.user.id)
        .single();

      if (profileError || profile?.role !== 'admin') {
        alert('You do not have access to this page.');
        navigate('/');
        return;
      }

      await loadDashboardData();
    };

    checkAdmin();
  }, [navigate]);

  const loadDashboardData = async () => {
    setLoading(true);
    
    try {
      // Load all data in parallel
      const [
        servicesRes,
        usersRes,
        bookingsRes,
        todayBookingsRes,
        unreadContactsRes // Add contact messages query
      ] = await Promise.all([
        supabase.from('services').select('id', { count: 'exact' }),
        supabase.from('profiles').select('id', { count: 'exact' }),
        supabase.from('bookings').select('*').order('booking_date', { ascending: false }).limit(10),
        supabase.from('bookings').select('id', { count: 'exact' }).eq('booking_date', new Date().toISOString().split('T')[0]),
        supabase.from('contact_messages').select('id', { count: 'exact' }).eq('status', 'unread') // Get unread messages
      ]);

      // Set stats
      setStats({
        totalServices: servicesRes.count || 0,
        totalUsers: usersRes.count || 0,
        totalBookings: bookingsRes.data?.length || 0,
        todayBookings: todayBookingsRes.count || 0,
        unreadContacts: unreadContactsRes.count || 0 // Set unread contacts count
      });

      // Set bookings
      setBookings(bookingsRes.data || []);

    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Function to add service (keeping your existing)
  const addService = async (name) => {
    if (!name) return;
    const { error } = await supabase.from('services').insert([{ name }]);
    if (error) {
      alert('Failed to add service: ' + error.message);
      return;
    }
    alert('Service added');
    loadDashboardData(); // Refresh data
  };

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Admin Sidebar */}
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main Content */}
      <div className="flex-1 md:ml-64">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <button
                onClick={toggleSidebar}
                className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                <span className="text-xl">☰</span>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Admin Dashboard</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Welcome back, Administrator
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">
                <span className="text-xl">🔔</span>
              </button>
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-6">
          {/* Quick Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Total Services</p>
                  <p className="text-3xl font-bold mt-2">{stats.totalServices}</p>
                </div>
                <span className="text-3xl">🛠️</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Total Users</p>
                  <p className="text-3xl font-bold mt-2">{stats.totalUsers}</p>
                </div>
                <span className="text-3xl">👥</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Total Bookings</p>
                  <p className="text-3xl font-bold mt-2">{stats.totalBookings}</p>
                </div>
                <span className="text-3xl">📅</span>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Today's Bookings</p>
                  <p className="text-3xl font-bold mt-2">{stats.todayBookings}</p>
                </div>
                <span className="text-3xl">🔥</span>
              </div>
            </div>

            {/* ADD THIS NEW CONTACTS STAT CARD */}
            <div className="bg-gradient-to-r from-pink-500 to-pink-600 rounded-xl p-6 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm opacity-90">Unread Messages</p>
                  <p className="text-3xl font-bold mt-2">{stats.unreadContacts}</p>
                </div>
                <span className="text-3xl">📧</span>
              </div>
            </div>
          </div>

          {/* Quick Actions - UPDATED WITH CONTACTS CARD */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
              <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => {
                    const name = prompt('Enter new service name:');
                    if (name && name.trim()) addService(name.trim());
                  }}
                  className="w-full flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                >
                  <span className="text-xl">➕</span>
                  <span className="font-medium">Add New Service</span>
                </button>
                <button
                  onClick={() => navigate('/admin/users')}
                  className="w-full flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                >
                  <span className="text-xl">👥</span>
                  <span className="font-medium">Manage Users</span>
                </button>
                <button
                  onClick={() => navigate('/admin/services')}
                  className="w-full flex items-center gap-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
                >
                  <span className="text-xl">🛠️</span>
                  <span className="font-medium">Manage Services</span>
                </button>
                {/* ADD THIS CONTACTS ACTION BUTTON */}
                <button
                  onClick={() => navigate('/admin/contacts')}
                  className="w-full flex items-center gap-3 p-3 bg-pink-50 dark:bg-pink-900/20 rounded-lg hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-colors"
                >
                  <span className="text-xl">📧</span>
                  <span className="font-medium">Contact Messages</span>
                  {stats.unreadContacts > 0 && (
                    <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      {stats.unreadContacts} new
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="md:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Recent Bookings</h3>
                <button
                  onClick={() => navigate('/admin/bookings')}
                  className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                >
                  View All →
                </button>
              </div>
              
              {loading ? (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">Loading bookings...</p>
                </div>
              ) : bookings.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-600 dark:text-gray-400">ID</th>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-600 dark:text-gray-400">Service</th>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-600 dark:text-gray-400">Date</th>
                        <th className="py-3 px-4 text-left text-sm font-medium text-gray-600 dark:text-gray-400">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.slice(0, 5).map((booking) => (
                        <tr key={booking.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750">
                          <td className="py-3 px-4 text-sm">#{booking.id?.substring(0, 8)}...</td>
                          <td className="py-3 px-4 text-sm">{booking.service_name || 'General Service'}</td>
                          <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                            {new Date(booking.booking_date).toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              booking.status === 'completed' 
                                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                : booking.status === 'cancelled'
                                ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                            }`}>
                              {booking.status || 'pending'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No recent bookings found.
                </div>
              )}
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">System Status</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Database</p>
                  <p className="text-lg font-semibold text-green-600">Online</p>
                </div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">API Server</p>
                  <p className="text-lg font-semibold text-green-600">Online</p>
                </div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Uptime</p>
                  <p className="text-lg font-semibold text-blue-600">99.9%</p>
                </div>
                <div className="text-2xl">⏱️</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;