// Test component to verify frontend-backend connection
import React, { useState, useEffect } from 'react';

const ConnectionTest = () => {
  const [connectionStatus, setConnectionStatus] = useState('unknown');
  const [contacts, setContacts] = useState([]);

  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    testConnection();
  }, []);

  const testConnection = async () => {
    try {
      const response = await fetch(`${baseUrl}/api/contact`);
      if (response.ok) {
        const data = await response.json();
        setConnectionStatus('success');
        setContacts(data);
      } else {
        setConnectionStatus('error');
      }
    } catch (error) {
      console.error('Connection test failed:', error);
      setConnectionStatus('error');
    }
  };

  return (
    <div className="p-4 bg-gray-100 rounded-lg">
      <h2 className="text-lg font-bold mb-2">Frontend-Backend Connection Test</h2>
      <p>Status: 
        <span className={`ml-2 font-bold ${
          connectionStatus === 'success' ? 'text-green-600' : 
          connectionStatus === 'error' ? 'text-red-600' : 'text-yellow-600'
        }`}>
          {connectionStatus === 'success' ? 'Connected' : 
           connectionStatus === 'error' ? 'Connection Failed' : 'Testing...'}
        </span>
      </p>
      {connectionStatus === 'success' && (
        <div className="mt-2">
          <p>Found {contacts.length} contacts in database</p>
        </div>
      )}
    </div>
  );
};

export default ConnectionTest;