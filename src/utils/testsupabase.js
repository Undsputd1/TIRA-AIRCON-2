import { createClient } from '@supabase/supabase-js';

async function testSupabase() {
  console.log('=== Supabase Connection Test ===');
  
  const supabaseUrl = 'https://lokaesywixpmpzudpjak.supabase.co';
  const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxva2Flc3l3aXhwbXB6dWRwamFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwNjE1NDIsImV4cCI6MjA3NjYzNzU0Mn0.W90UhbdCBJ-_yFNf1dYU-_i6iXWCjSsABrzX0qN9Odo';
  
  console.log('URL:', supabaseUrl);
  console.log('Key exists:', !!supabaseKey);
  
  const supabase = createClient(supabaseUrl, supabaseKey);
  
  // Test 1: Simple fetch to Supabase REST API
  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/`, {
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`
      }
    });
    console.log('Test 1 - REST API Response:', response.status, response.statusText);
  } catch (error) {
    console.error('Test 1 - Network Error:', error.message);
  }
  
  // Test 2: Try auth endpoint
  try {
    const response = await fetch(`${supabaseUrl}/auth/v1/`, {
      headers: {
        'apikey': supabaseKey
      }
    });
    console.log('Test 2 - Auth API Response:', response.status, response.statusText);
  } catch (error) {
    console.error('Test 2 - Network Error:', error.message);
  }
  
  // Test 3: Create a test user
  try {
    const { data, error } = await supabase.auth.signUp({
      email: 'test@example.com',
      password: 'testpassword123'
    });
    
    if (error) {
      console.log('Test 3 - Signup Error:', error.message);
    } else {
      console.log('Test 3 - Signup Success:', data);
    }
  } catch (error) {
    console.error('Test 3 - Exception:', error.message);
  }
}

// Run test
testSupabase();