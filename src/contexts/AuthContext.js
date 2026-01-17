import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email, password, fullName) => {
    console.log('SignUp called with:', { email, fullName });
    
    try {
      // 1. Create auth user
      console.log('Creating auth user...');
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { 
            full_name: fullName,
            username: email.split('@')[0]
          },
        },
      });

      console.log('Auth response:', { authData, authError });
      
      if (authError) {
        console.error('Auth error:', authError);
        return { error: authError };
      }

      // 2. Create profile in database - MATCH YOUR EXACT TABLE STRUCTURE
      if (authData.user) {
        console.log('Creating profile for user:', authData.user.id);
        
        const username = email.split('@')[0];
        const now = new Date().toISOString();
        
        const { error: profileError } = await supabase
          .from('profiles')
          .insert([
            {
              id: authData.user.id,
              email: email,
              full_name: fullName,
              username: username, // REQUIRED by your table
              role: 'customer',
              joined_at: now,     // REQUIRED by your table
              created_at: now,
              phone: null,        // Optional but exists in table
              address: null,      // Optional but exists in table
              profile_picture: null // Optional but exists in table
            }
          ]);
        
        console.log('Profile creation result:', { profileError });
        
        if (profileError) {
          console.error('Profile creation failed:', profileError);
          // Don't fail the whole signup - user can update profile later
          console.warn('Profile not created, but auth user was created. Error:', profileError.message);
          // Return success anyway - profile can be fixed later
          return { data: authData, error: null };
        }
      }

      console.log('SignUp completed successfully');
      return { data: authData, error: null };
      
    } catch (error) {
      console.error('SignUp catch error:', error);
      return { error };
    }
  };

  const value = {
    user,
    signUp,
    signIn: (email, password) =>
      supabase.auth.signInWithPassword({
        email,
        password,
      }),
    signOut: () => supabase.auth.signOut(),
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}