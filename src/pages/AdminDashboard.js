import React, { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bookings, setBookings] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  useEffect(() => {
    // Check admin session + role
    const check = async () => {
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

      await loadBookings();
    };

    check();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addService = async (name) => {
    if (!name) return;
    const { error } = await supabase.from('services').insert([{ name }]);
    if (error) {
      alert('Failed to add service: ' + error.message);
      return;
    }
    alert('Service added');
  };

  const loadBookings = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('admin_bookings')
      .select('*')
      .order('booking_date', { ascending: false });

    if (error) {
      console.error('Error loading bookings', error);
      setBookings([]);
    } else {
      setBookings(data || []);
    }
    setLoading(false);
  };

  return (
    <div className="relative">
      <Sidebar isOpen={sidebarOpen} onClose={toggleSidebar} />
      <Header onMenuClick={toggleSidebar} />

      <main className="p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <button
            onClick={() => {
              const name = prompt('Enter new service name:');
              if (name && name.trim()) addService(name.trim());
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-500"
          >
            ➕ Add New Service
          </button>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md">
            <h3 className="text-gray-600 dark:text-gray-300">Total Services</h3>
            <p className="text-3xl font-bold mt-2 text-blue-600">12</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md">
            <h3 className="text-gray-600 dark:text-gray-300">Active Users</h3>
            <p className="text-3xl font-bold mt-2 text-green-500">245</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md">
            <h3 className="text-gray-600 dark:text-gray-300">Pending Reports</h3>
            <p className="text-3xl font-bold mt-2 text-yellow-500">7</p>
          </div>
        </section>

        <section className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 mb-10">
          <h2 className="text-2xl font-semibold mb-4">Bookings</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="border-b border-gray-300 dark:border-gray-700">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">User Email</th>
                  <th className="p-3">Service</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Time</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Notes</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td className="p-3 text-gray-500" colSpan="7">Loading bookings...</td>
                  </tr>
                ) : bookings && bookings.length > 0 ? (
                  bookings.map((b) => (
                    <tr key={b.booking_id} className="border-b border-gray-200 dark:border-gray-700">
                      <td className="p-3">{b.booking_id}</td>
                      <td className="p-3">{b.user_email || '—'}</td>
                      <td className="p-3">{b.service_name || '—'}</td>
                      <td className="p-3">{b.booking_date}</td>
                      <td className="p-3">{b.booking_time}</td>
                      <td className={`p-3 font-semibold ${b.status === 'Scheduled' ? 'text-green-500' : 'text-yellow-500'}`}>{b.status}</td>
                      <td className="p-3">{b.notes || '—'}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="p-3 text-gray-500" colSpan="7">No bookings found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
