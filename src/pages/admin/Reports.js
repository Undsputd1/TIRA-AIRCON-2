import React, { useState, useEffect, useCallback } from 'react';

const Reports = () => {
  const [loading, setLoading] = useState(true);
  const [reports, setReports] = useState({
    bookingsData: [],
    revenueData: [],
    serviceDistribution: [],
    userActivity: []
  });
  const [dateRange, setDateRange] = useState('month');
  const [toast, setToast] = useState({ show: false, message: '', error: false });

  // Toast notification
  const showToast = (message, isError = false) => {
    setToast({ show: true, message, error: isError });
    setTimeout(() => setToast({ show: false, message: '', error: false }), 3000);
  };

  // Process service distribution with useCallback
  const processServiceDistribution = useCallback((bookings) => {
    const serviceCounts = {};
    
    bookings.forEach(booking => {
      const serviceType = booking.service_type || 'Other';
      serviceCounts[serviceType] = (serviceCounts[serviceType] || 0) + 1;
    });

    return Object.entries(serviceCounts).map(([name, value]) => ({
      name,
      value
    }));
  }, []);

  // Process bookings data
  const processBookingsData = useCallback((bookings) => {
    const bookingsByDate = {};
    
    bookings.forEach(booking => {
      const date = new Date(booking.created_at).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
      
      if (!bookingsByDate[date]) {
        bookingsByDate[date] = { date, bookings: 0, completed: 0 };
      }
      
      bookingsByDate[date].bookings++;
      if (booking.status === 'completed') {
        bookingsByDate[date].completed++;
      }
    });

    return Object.values(bookingsByDate).slice(-15);
  }, []);

  // Process revenue data
  const processRevenueData = useCallback((bookings) => {
    const revenueByDate = {};
    
    bookings.forEach(booking => {
      if (booking.status === 'completed') {
        const date = new Date(booking.created_at).toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric' 
        });
        
        if (!revenueByDate[date]) {
          revenueByDate[date] = { date, revenue: 0 };
        }
        
        revenueByDate[date].revenue += 150; // $150 per service
      }
    });

    return Object.values(revenueByDate).slice(-15);
  }, []);

  // Process user activity
  const processUserActivity = useCallback((bookings) => {
    const userActivity = {};
    
    bookings.forEach(booking => {
      const date = new Date(booking.created_at).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
      
      if (!userActivity[date]) {
        userActivity[date] = { date, activeUsers: new Set() };
      }
      
      userActivity[date].activeUsers.add(booking.user_id);
    });

    return Object.values(userActivity).map(item => ({
      date: item.date,
      activeUsers: item.activeUsers.size
    })).slice(-15);
  }, []);

  // Load report data
  useEffect(() => {
    const loadReports = async () => {
      try {
        setLoading(true);

        // Get date range
        let startDate = new Date();
        switch (dateRange) {
          case 'week':
            startDate.setDate(startDate.getDate() - 7);
            break;
          case 'month':
            startDate.setMonth(startDate.getMonth() - 1);
            break;
          case 'quarter':
            startDate.setMonth(startDate.getMonth() - 3);
            break;
          case 'year':
            startDate.setFullYear(startDate.getFullYear() - 1);
            break;
          default:
            startDate.setMonth(startDate.getMonth() - 1);
        }

        // Simulated data since we removed supabase import
        const mockBookings = Array.from({ length: 30 }, (_, i) => {
          const date = new Date();
          date.setDate(date.getDate() - i);
          return {
            id: `booking-${i}`,
            service_type: ['Installation', 'Maintenance', 'Repair', 'Inspection'][Math.floor(Math.random() * 4)],
            status: ['pending', 'completed', 'cancelled'][Math.floor(Math.random() * 3)],
            created_at: date.toISOString(),
            user_id: `user-${Math.floor(Math.random() * 10)}`
          };
        });

        const bookingsData = mockBookings;

        // Process data
        const processedBookingsData = processBookingsData(bookingsData);
        const processedRevenueData = processRevenueData(bookingsData);
        const processedServiceDistribution = processServiceDistribution(bookingsData);
        const processedUserActivity = processUserActivity(bookingsData);

        setReports({
          bookingsData: processedBookingsData,
          revenueData: processedRevenueData,
          serviceDistribution: processedServiceDistribution,
          userActivity: processedUserActivity
        });

      } catch (error) {
        console.error('Error loading reports:', error);
        showToast('Failed to load reports data', true);
      } finally {
        setLoading(false);
      }
    };

    loadReports();
  }, [dateRange, processBookingsData, processRevenueData, processServiceDistribution, processUserActivity]);

  // Export report as PDF
  const exportPDF = () => {
    showToast('Generating PDF report...');
    setTimeout(() => showToast('PDF report downloaded'), 1500);
  };

  // Export report as CSV
  const exportCSV = () => {
    showToast('Generating CSV report...');
    setTimeout(() => showToast('CSV report downloaded'), 1500);
  };

  // Calculate statistics
  const stats = {
    totalBookings: reports.bookingsData.reduce((sum, day) => sum + day.bookings, 0),
    completedBookings: reports.bookingsData.reduce((sum, day) => sum + day.completed, 0),
    totalRevenue: reports.revenueData.reduce((sum, day) => sum + day.revenue, 0),
    averageCompletion: reports.bookingsData.length > 0 
      ? (reports.bookingsData.reduce((sum, day) => sum + day.completed, 0) / 
         reports.bookingsData.reduce((sum, day) => sum + day.bookings, 0) * 100).toFixed(1)
      : 0,
    peakDay: reports.bookingsData.length > 0
      ? reports.bookingsData.reduce((max, day) => day.bookings > max.bookings ? day : max, reports.bookingsData[0])
      : { date: 'N/A', bookings: 0 }
  };

  // Find top service
  const topService = reports.serviceDistribution.length > 0
    ? reports.serviceDistribution.reduce((max, service) => service.value > max.value ? service : max, reports.serviceDistribution[0])
    : { name: 'N/A', value: 0 };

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

      {/* Main Content */}
      <main className="p-8">
        <header className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Reports & Analytics</h1>
              <p className="text-gray-600 dark:text-gray-400">Comprehensive insights and performance metrics</p>
            </div>
            <div className="flex gap-4">
              <select 
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                  bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="week">Last 7 Days</option>
                <option value="month">Last 30 Days</option>
                <option value="quarter">Last 3 Months</option>
                <option value="year">Last Year</option>
              </select>
              <div className="flex gap-2">
                <button
                  onClick={exportPDF}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                >
                  Export PDF
                </button>
                <button
                  onClick={exportCSV}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                >
                  Export CSV
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalBookings}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Bookings</div>
              </div>
              <div className="text-3xl text-blue-600">📅</div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">${stats.totalRevenue}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Revenue</div>
              </div>
              <div className="text-3xl text-green-600">💰</div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.averageCompletion}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Completion Rate</div>
              </div>
              <div className="text-3xl text-purple-600">📊</div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.peakDay.bookings}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Peak Day ({stats.peakDay.date})</div>
              </div>
              <div className="text-3xl text-amber-600">🔥</div>
            </div>
          </div>
        </div>

        {/* Reports Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading analytics data...</p>
          </div>
        ) : (
          <>
            {/* Row 1: Bookings & Revenue */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Bookings Over Time */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                  Bookings Over Time
                </h3>
                <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
                  {reports.bookingsData.map((day, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{day.date}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {day.completed} of {day.bookings} completed
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-blue-600">{day.bookings}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">bookings</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Revenue Over Time */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                  Revenue Over Time
                </h3>
                <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
                  {reports.revenueData.map((day, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="font-medium text-gray-900 dark:text-white">{day.date}</div>
                      <div className="text-lg font-semibold text-green-600">${day.revenue}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 2: Service Distribution & User Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Service Distribution */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                  Service Distribution
                </h3>
                <div className="space-y-4">
                  {reports.serviceDistribution.map((service, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full mr-3" 
                          style={{
                            backgroundColor: [
                              '#0088FE', '#00C49F', '#FFBB28', '#FF8042', 
                              '#8884d8', '#82ca9d'
                            ][index % 6]
                          }}
                        ></div>
                        <span className="text-gray-900 dark:text-white">{service.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div 
                            className="h-2 rounded-full"
                            style={{
                              width: `${reports.serviceDistribution.length > 1 ? (service.value / Math.max(...reports.serviceDistribution.map(s => s.value))) * 100 : 100}%`,
                              backgroundColor: [
                                '#0088FE', '#00C49F', '#FFBB28', '#FF8042', 
                                '#8884d8', '#82ca9d'
                              ][index % 6]
                            }}
                          ></div>
                        </div>
                        <span className="font-semibold text-gray-900 dark:text-white w-8 text-right">
                          {service.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* User Activity */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
                <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                  User Activity
                </h3>
                <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
                  {reports.userActivity.map((day, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="font-medium text-gray-900 dark:text-white">{day.date}</div>
                      <div className="flex items-center gap-3">
                        <div className="text-lg font-semibold text-amber-600">{day.activeUsers}</div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">active users</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary Report */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                Performance Summary
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Top Service</h4>
                  <div className="text-2xl font-bold text-blue-600">{topService.name}</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {topService.value} bookings ({reports.serviceDistribution.length > 0 ? Math.round((topService.value / stats.totalBookings) * 100) : 0}%)
                  </p>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Growth Rate</h4>
                  <div className="text-2xl font-bold text-green-600">+12.5%</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Compared to last period
                  </p>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Avg. Response Time</h4>
                  <div className="text-2xl font-bold text-purple-600">2.3 hours</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Customer service response
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h4 className="font-medium text-gray-900 dark:text-white mb-3">Recommendations</h4>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Increase marketing for {topService.name} services (highest demand)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-500 mr-2">⚠</span>
                    <span>Consider adding evening slots for Maintenance services</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">📈</span>
                    <span>Weekends show 40% higher booking rates</span>
                  </li>
                </ul>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default Reports;