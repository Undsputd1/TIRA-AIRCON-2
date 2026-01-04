import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../utils/supabase';

const EditProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState({
    full_name: '',
    email: '',
    username: '',
    profile_picture: ''
  });
  const [showUsername, setShowUsername] = useState(false);

  // Toast notification
  const showToast = (message, isError = false) => {
    if (isError) {
      alert('Error: ' + message);
    } else {
      alert(message);
    }
  };



  // Handle profile picture upload
  const handleProfilePictureUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}-${Date.now()}.${fileExt}`;
      const filePath = `${user.id}/${fileName}`;

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('profile-pictures')
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('profile-pictures')
        .getPublicUrl(filePath);

      const publicUrl = urlData.publicUrl;

      // Update profile with new picture URL
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ profile_picture: publicUrl })
        .eq('id', user.id);

      if (updateError) throw updateError;

      // Update local state
      setProfile(prev => ({ ...prev, profile_picture: publicUrl }));
      showToast('Profile picture updated successfully!');

    } catch (error) {
      console.error('Upload error:', error);
      showToast('Failed to upload profile picture: ' + error.message, true);
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (!user) {
        showToast('User not authenticated', true);
        return;
      }

      // Validate required fields
      if (showUsername && !profile.username.trim()) {
        showToast('Username cannot be empty', true);
        setSaving(false);
        return;
      }

      // Prepare update data
      const updateData = {
        full_name: profile.full_name.trim(),
        email: profile.email,
        updated_at: new Date().toISOString()
      };

      // Add username if it's a new profile
      if (showUsername) {
        updateData.username = profile.username.trim();
      }

      // Check if profile exists
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', user.id)
        .single();

      let result;
      if (existingProfile) {
        // Update existing profile
        result = await supabase
          .from('profiles')
          .update(updateData)
          .eq('id', user.id);
      } else {
        // Create new profile
        result = await supabase
          .from('profiles')
          .insert([{
            id: user.id,
            ...updateData,
            created_at: new Date().toISOString()
          }]);
      }

      if (result.error) throw result.error;

      showToast('Profile updated successfully!');
      navigate('/profile');

    } catch (error) {
      console.error('Error saving profile:', error);
      showToast('Error saving changes: ' + error.message, true);
    } finally {
      setSaving(false);
    }
  };

  // Handle input changes
  const handleInputChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        
        if (!user) {
          navigate('/login');
          return;
        }

        // Get profile data
        const { data: profileData, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (error) {
          if (error.code === 'PGRST116') {
            // Profile doesn't exist, show username field
            setShowUsername(true);
            setProfile({
              full_name: '',
              email: user.email || '',
              username: '',
              profile_picture: ''
            });
          } else {
            throw error;
          }
        } else {
          setProfile({
            full_name: profileData.full_name || '',
            email: profileData.email || user.email || '',
            username: profileData.username || '',
            profile_picture: profileData.profile_picture || ''
          });
          setShowUsername(!profileData.username);
        }

      } catch (error) {
        console.error('Error loading profile:', error);
        showToast('Failed to load profile', true);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      loadProfile();
    } else {
      navigate('/login');
    }
  }, [user, navigate, showUsername]);

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen justify-between text-[#111418]">
        {/* Header */}
        <header className="flex items-center justify-between p-4 pb-2 border-b">
          <button
            onClick={() => navigate('/profile')}
            className="text-[#111418] flex size-12 items-center justify-center cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
              <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
            </svg>
          </button>
          <h2 className="text-lg font-bold flex-1 text-center pr-12">Edit Profile</h2>
        </header>

        {/* Loading Spinner */}
        <main className="flex-1 p-6 space-y-6 max-w-md mx-auto w-full">
          <div className="flex justify-center items-center py-10">
            <svg className="animate-spin h-10 w-10 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
            </svg>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen justify-between text-[#111418]" style={{ fontFamily: 'Inter, "Noto Sans", sans-serif' }}>
      {/* Header */}
      <header className="flex items-center justify-between p-4 pb-2 border-b">
        <button
          onClick={() => navigate('/profile')}
          className="text-[#111418] flex size-12 items-center justify-center cursor-pointer hover:bg-gray-100 rounded-lg transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
            <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z" />
          </svg>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center pr-12">Edit Profile</h2>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 space-y-6 max-w-md mx-auto w-full">
        <div className="space-y-6">
          {/* Profile Picture */}
          <div className="flex flex-col items-center gap-3">
            <div
              className="rounded-full bg-center bg-cover w-32 h-32 border border-gray-300"
              style={{
                backgroundImage: profile.profile_picture 
                  ? `url(${profile.profile_picture})`
                  : 'url(https://via.placeholder.com/150)'
              }}
            ></div>
            <label className="cursor-pointer text-blue-600 text-sm hover:underline">
              Change Picture
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleProfilePictureUpload}
              />
            </label>
          </div>

          {/* Edit Profile Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input
                type="text"
                value={profile.full_name}
                onChange={(e) => handleInputChange('full_name', e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                value={profile.email}
                readOnly
                className="w-full rounded-lg border border-gray-300 px-3 py-2 bg-gray-100 text-gray-500"
              />
            </div>

            {/* Username (only show for new profiles) */}
            {showUsername && (
              <div>
                <label className="block text-sm font-medium mb-1">Username</label>
                <input
                  type="text"
                  value={profile.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Choose a username"
                />
              </div>
            )}

            {/* Save Button */}
            <button
              type="submit"
              disabled={saving}
              className="w-full bg-blue-600 text-white font-medium px-4 py-3 rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default EditProfile;


