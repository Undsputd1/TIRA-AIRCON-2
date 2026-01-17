import React, { useState, useEffect } from 'react';
import { supabase } from '../utils/supabase';

function SupabaseTest() {
  const [testResults, setTestResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const addResult = (message, success) => {
    setTestResults(prev => [...prev, {
      message,
      success,
      time: new Date().toLocaleTimeString()
    }]);
  };

  const runTests = async () => {
    setLoading(true);
    setTestResults([]);
    
    addResult('Starting Supabase tests...', 'info');
    
    // Test 1: Basic auth connection
    try {
      const { data, error } = await supabase.auth.getSession();
      if (error) {
        addResult(`❌ Auth Test Failed: ${error.message}`, false);
      } else {
        addResult('✅ Auth Connection Successful', true);
      }
    } catch (err) {
      addResult(`❌ Network Error: ${err.message}`, false);
    }
    
    // Test 2: Try to fetch from a table (change to your actual table)
    try {
      // Try common table names
      const tablesToTry = ['users', 'contacts', 'messages', 'profiles'];
      
      for (let table of tablesToTry) {
        const { data, error } = await supabase
          .from(table)
          .select('*')
          .limit(1);
        
        if (!error) {
          addResult(`✅ Can access table: ${table}`, true);
          break;
        }
      }
    } catch (err) {
      addResult(`❌ Database Error: ${err.message}`, false);
    }
    
    // Test 3: Try signup (won't actually create if email exists)
    try {
      const testEmail = `test${Date.now()}@test.com`;
      const { data, error } = await supabase.auth.signUp({
        email: testEmail,
        password: 'testpassword123'
      });
      
      if (error && error.message.includes('already registered')) {
        addResult('✅ Auth signup endpoint working', true);
      } else if (error) {
        addResult(`⚠️ Signup test: ${error.message}`, 'warning');
      } else {
        addResult('✅ Signup successful (test user created)', true);
      }
    } catch (err) {
      addResult(`❌ Signup Error: ${err.message}`, false);
    }
    
    setLoading(false);
  };

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      background: 'white',
      border: '2px solid #ccc',
      borderRadius: '8px',
      padding: '15px',
      zIndex: 9999,
      maxWidth: '400px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ marginTop: 0 }}>🔧 Supabase Test</h3>
      <button 
        onClick={runTests}
        disabled={loading}
        style={{
          padding: '8px 16px',
          background: '#1172d4',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '10px'
        }}
      >
        {loading ? 'Testing...' : 'Run Tests'}
      </button>
      
      <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
        {testResults.map((result, index) => (
          <div key={index} style={{
            padding: '5px',
            margin: '5px 0',
            borderLeft: `3px solid ${result.success === true ? 'green' : result.success === false ? 'red' : 'orange'}`,
            background: '#f5f5f5',
            fontSize: '12px'
          }}>
            <strong>{result.success === true ? '✅' : result.success === false ? '❌' : '⚠️'}</strong>
            {' '}{result.message}
            <div style={{ fontSize: '10px', color: '#666' }}>{result.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SupabaseTest;