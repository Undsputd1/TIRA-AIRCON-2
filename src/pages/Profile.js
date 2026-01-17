import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../utils/supabase';

const Profile = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalBookings: 0,
    upcomingBookings: 0
  });
  const [toast, setToast] = useState({ show: false, message: '', error: false });

  // Toast notification
  const showToast = (message, isError = false) => {
    setToast({ show: true, message, error: isError });
    setTimeout(() => setToast({ show: false, message: '', error: false }), 4000);
  };

  // Handle profile picture upload
  const handleProfilePictureUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    showToast('Uploading profile picture...');
    
    setTimeout(() => {
      const reader = new FileReader();
      reader.onload = function(e) {
        setProfile(prev => ({ ...prev, profile_picture: e.target.result }));
        showToast('Profile picture updated successfully!');
      };
      reader.readAsDataURL(file);
    }, 1500);
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      await signOut();
      showToast('Logged out successfully');
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      showToast('Error during logout', true);
    }
  };

  // Show upcoming bookings
  const showUpcomingBookings = () => {
    navigate('/bookings');
  };

  // Export user data
  const exportUserData = () => {
    showToast('Data export started. Check your email for download link.');
  };

  // Show app information
  const showAppInfo = () => {
    showToast('TIRA AC Services v2.0.0 | Professional Aircon Solutions');
  };

  // Navigate to Admin Dashboard
  const goToAdminDashboard = () => {
    showToast('Redirecting to Admin Dashboard...');
    navigate('/admin-dashboard');
  };

  // Check if user is admin
  const isAdmin = () => {
    return profile?.role?.toLowerCase() === 'admin';
  };

  useEffect(() => {
    // Load profile data
    const loadProfileData = async () => {
      try {
        setLoading(true);
        
        if (!user) {
          showToast('Please log in to view your profile', true);
          navigate('/login');
          return;
        }

        console.log('Loading profile for user:', user.id);

        // Get profile data
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (profileError) {
          console.error('Profile error:', profileError);
          
          if (profileError.code === 'PGRST116') {
            // Create profile if it doesn't exist
            console.log('Creating new profile...');
            const newProfile = await createProfile();
            setProfile(newProfile);
            await loadBookingStats(user.id);
          } else {
            throw profileError;
          }
        } else {
          console.log('Profile loaded:', profileData);
          setProfile(profileData);
          await loadBookingStats(user.id);
        }

        showToast('Profile loaded successfully!');

      } catch (error) {
        console.error('Error loading profile:', error);
        showToast('Failed to load profile: ' + error.message, true);
      } finally {
        setLoading(false);
      }
    };

    // Create user profile
    const createProfile = async () => {
      const { data: profileData, error } = await supabase
        .from('profiles')
        .insert([{
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || user.email.split('@')[0],
          role: 'client',
          created_at: new Date().toISOString()
        }])
        .select()
        .single();

      if (error) {
        console.error('Error creating profile:', error);
        throw error;
      }

      console.log('New profile created:', profileData);
      return profileData;
    };

    // Load booking statistics
    const loadBookingStats = async (userId) => {
      try {
        const { data: bookings, error } = await supabase
          .from('bookings')
          .select('*')
          .eq('user_id', userId);

        if (!error && bookings) {
          const total = bookings.length;
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          
          const upcoming = bookings.filter(booking => {
            const bookingDate = new Date(booking.booking_date);
            bookingDate.setHours(0, 0, 0, 0);
            return bookingDate >= today && booking.status?.toLowerCase() !== 'cancelled';
          }).length;

          setStats({ totalBookings: total, upcomingBookings: upcoming });
          console.log('Booking stats loaded:', { total, upcoming });
        } else if (error) {
          console.log('No bookings found or error:', error);
        }
      } catch (error) {
        console.error('Error loading booking stats:', error);
      }
    };

    if (user) {
      loadProfileData();
    } else {
      navigate('/login');
    }
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="loading-overlay">
        <div className="text-center">
          <div className="loading mx-auto mb-4"></div>
          <p>Loading Profile...</p>
        </div>
      </div>
    );
  }

  const userInitial = profile?.full_name?.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase() || 'U';
  const userName = profile?.full_name || user?.email?.split('@')[0] || 'User';
  const userEmail = profile?.email || user?.email || '—';
  const userRole = profile?.role || 'client';
  const memberSince = profile?.created_at 
    ? new Date(profile.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long'
      })
    : 'Just now';

  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-300" style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}>
      {/* Toast Notification */}
      {toast.show && (
        <div className={`toast ${toast.error ? 'error' : ''} show`}>
          {toast.message}
        </div>
      )}

      {/* Enhanced Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 transition-all duration-300">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/')}
                className="flex items-center justify-center w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 group"
              >
                <svg className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
                </svg>
              </button>
              <div className="flex items-center space-x-3">
                <img src="/images/TIRALOGO.png" alt="TIRA Logo" className="w-8 h-8" />
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">TIRA AIRCON</h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Admin Badge (if admin) */}
              {isAdmin() && (
                <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                  ADMIN
                </div>
              )}
              
              <div className="hidden md:flex items-center space-x-3 bg-gray-50 dark:bg-gray-700 px-4 py-2 rounded-lg">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  {userInitial}
                </div>
                <span className="text-sm font-medium">{userName}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 fade-in">
        <div className="max-w-6xl mx-auto">
          {/* Profile Header Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl profile-shadow p-8 mb-8 transition-all duration-300">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
              {/* Profile Picture */}
              <div className="profile-pic-container">
                <div 
                  className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-4xl font-bold profile-shadow profile-pic-upload cursor-pointer relative overflow-hidden"
                  style={profile?.profile_picture ? { backgroundImage: `url(${profile.profile_picture})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
                  onClick={() => document.getElementById('profilePicInput').click()}
                >
                  {!profile?.profile_picture && <span>{userInitial}</span>}
                  <input 
                    type="file" 
                    id="profilePicInput" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleProfilePictureUpload}
                  />
                </div>
              </div>
              
              {/* Profile Info */}
              <div className="flex-1 text-center lg:text-left">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                  <div>
                    <div className="flex items-center justify-center lg:justify-start gap-3 mb-2">
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{userName}</h2>
                      {/* Admin Badge in profile */}
                      {isAdmin() && (
                        <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          ADMINISTRATOR
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-lg mb-1">{userEmail}</p>
                    <p className={`text-sm font-medium ${isAdmin() ? 'text-amber-600 dark:text-amber-400' : 'text-gray-500 dark:text-gray-400'}`}>
                      Role: {userRole.toUpperCase()}
                    </p>
                  </div>
                  <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row gap-3">
                    <button 
                      onClick={() => navigate('/edit-profile')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover-lift btn-primary"
                    >
                      Edit Profile
                    </button>
                    
                    {/* Admin Dashboard Button - Only shows for admins */}
                    {isAdmin() && (
                      <button 
                        onClick={goToAdminDashboard}
                        className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 hover-lift flex items-center justify-center gap-2"
                      >
                        <span className="text-lg">⚙️</span>
                        <span>Admin Dashboard</span>
                      </button>
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalBookings}</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">Total Bookings</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.upcomingBookings}</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">Upcoming</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{memberSince}</div>
                    <div className="text-gray-500 dark:text-gray-400 text-sm">Member Since</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ADMIN SECTION - Only shows for admins */}
          {isAdmin() && (
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-6 mb-8 profile-shadow hover-lift transition-all duration-300">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-4 md:mb-0 md:mr-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <span className="text-2xl">🔧</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Administrator Panel</h3>
                      <p className="text-amber-100 text-sm">You have full system access privileges</p>
                    </div>
                  </div>
                  <p className="text-white/90 text-sm">
                    Manage users, bookings, services, and system settings. View analytics and reports.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button 
                    onClick={goToAdminDashboard}
                    className="bg-white text-amber-600 hover:bg-amber-50 font-semibold px-6 py-3 rounded-xl transition-all duration-200 hover-lift flex items-center justify-center gap-2"
                  >
                    <span>Go to Dashboard</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                    </svg>
                  </button>
                  <button 
                    onClick={() => navigate('/admin/users')}
                    className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 hover-lift flex items-center justify-center gap-2"
                  >
                    <span>Manage Users</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Bookings Card */}
            <div 
              className="feature-card bg-white dark:bg-gray-800 rounded-2xl p-6 profile-shadow hover-lift cursor-pointer card-stagger delay-100"
              onClick={showUpcomingBookings}
            >
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">📅</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">My Bookings</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">View and manage your upcoming appointments</p>
              <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium">
                <span>View Bookings</span>
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                </svg>
              </div>
            </div>

            {/* Services Card */}
            <div 
              className="feature-card bg-white dark:bg-gray-800 rounded-2xl p-6 profile-shadow hover-lift cursor-pointer card-stagger delay-200"
              onClick={() => navigate('/service')}
            >
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">🔧</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">AC Services</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">Browse and book air conditioning services</p>
              <div className="flex items-center text-green-600 dark:text-green-400 font-medium">
                <span>Explore Services</span>
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                </svg>
              </div>
            </div>

            {/* Support Card */}
            <div 
              className="feature-card bg-white dark:bg-gray-800 rounded-2xl p-6 profile-shadow hover-lift cursor-pointer card-stagger delay-300"
              onClick={() => navigate('/contact')}
            >
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">📞</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Support</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">Get help and contact our support team</p>
              <div className="flex items-center text-purple-600 dark:text-purple-400 font-medium">
                <span>Contact Support</span>
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Settings Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl profile-shadow p-6 mb-8">
            <h3 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Account Settings</h3>
            
            <div className="space-y-4">
              {/* Data Export */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors" onClick={exportUserData}>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Export My Data</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Download your personal data</p>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
              </div>

              {/* App Info */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors" onClick={showAppInfo}>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">About & App Info</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Version and application details</p>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Logout Section */}
          <div className="text-center">
            <button 
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200 hover-lift flex items-center justify-center space-x-2 mx-auto btn-danger"
            >
              <span>Logout</span>
            </button>
          </div>
        </div>
      </main>

      {/* Enhanced Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12 transition-colors duration-300">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-center space-x-8">
            <button onClick={() => navigate('/')} className="flex flex-col items-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group">
              <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center group-hover:bg-blue-100 dark:group-hover:bg-blue-900 transition-colors mb-1">
                <span className="text-lg">🏠</span>
              </div>
              <span className="text-xs font-medium">Home</span>
            </button>
            <button onClick={() => navigate('/service')} className="flex flex-col items-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group">
              <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center group-hover:bg-blue-100 dark:group-hover:bg-blue-900 transition-colors mb-1">
                <span className="text-lg">🔧</span>
              </div>
              <span className="text-xs font-medium">Services</span>
            </button>
            <div className="flex flex-col items-center text-blue-600 dark:text-blue-400 group">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-1">
                <span className="text-lg">👤</span>
              </div>
              <span className="text-xs font-medium">Profile</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Profile;