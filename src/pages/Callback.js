// src/pages/Callback.js
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../utils/supabase';

function Callback() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        console.log('Processing auth callback...');
        
        // Get the URL hash to check what type of callback this is
        const hash = window.location.hash.substring(1);
        const params = new URLSearchParams(hash);
        const type = params.get('type');
        
        console.log('Callback type:', type || 'magic-link');
        console.log('Full hash:', hash);
        
        // ✅ FIXED: Check for ANY recovery indicator
        if (type === 'recovery' || hash.includes('type=recovery')) {
          console.log('Password reset flow detected');
          
          // 🔥 SUPABASE AUTO-LOGS USER IN - WE NEED TO SIGN THEM OUT
          // Get current session (Supabase auto-created it)
          const { data: { session } } = await supabase.auth.getSession();
          
          if (session) {
            console.log('Supabase auto-logged user in, signing out...');
            // Sign out immediately to prevent auto-login
            await supabase.auth.signOut();
          }
          
          // Navigate to reset password page
          navigate('/reset-password');
          return;
        }
        
        // Handle magic link login flow (if you want this later)
        // Get current session
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error('Session error:', sessionError);
          navigate('/login?error=auth_failed');
          return;
        }
        
        if (!session?.user) {
          console.log('No user session found');
          navigate('/login');
          return;
        }
        
        const userId = session.user.id;
        const userEmail = session.user.email;
        
        console.log('User authenticated:', userEmail);
        
        // Check if profile exists
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', userId)
          .single();
        
        // If profile doesn't exist (magic link user)
        if (profileError?.code === 'PGRST116' || !profile) {
          console.log('Creating profile for magic link user...');
          
          // Generate username from email
          const baseUsername = userEmail.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
          let username = baseUsername;
          
          // Check if username already exists
          const { data: existingUsernames } = await supabase
            .from('profiles')
            .select('username')
            .ilike('username', `${baseUsername}%`);
          
          if (existingUsernames && existingUsernames.length > 0) {
            username = `${baseUsername}${existingUsernames.length + 1}`;
          }
          
          // Create the profile
          const { error: insertError } = await supabase
            .from('profiles')
            .insert({
              id: userId,
              email: userEmail,
              username: username,
              full_name: session.user.user_metadata?.full_name || '',
              phone: session.user.user_metadata?.phone || '',
              role: 'client'
            });
          
          if (insertError) {
            console.error('Failed to create profile:', insertError);
          }
        }
        
        // Get final profile to check role
        const { data: finalProfile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', userId)
          .single();
        
        // Redirect based on role
        if (finalProfile?.role === 'admin') {
          navigate('/admin-dashboard');
        } else {
          navigate('/dashboard');
        }
        
      } catch (err) {
        console.error('Auth callback error:', err);
        navigate('/login?error=callback_error');
      }
    };

    // Wait for Supabase to process the URL
    setTimeout(() => {
      handleAuthCallback();
    }, 1000);
    
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#1172d4] mb-4"></div>
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
          Processing your request...
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Please wait a moment while we complete the authentication.
        </p>
      </div>
    </div>
  );
}

export default Callback;