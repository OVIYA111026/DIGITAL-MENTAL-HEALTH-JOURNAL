import React from 'react';
// Correct import paths assuming all files are in the same folder
import { AuthProvider } from './AuthContext'; 
import Navbar from './Navbar';
import Dashboard from './Dashboard';

// Main Application Component
const App = () => {
  return (
    // AuthProvider must wrap all components that need context
    <AuthProvider>
      <div style={{ fontFamily: 'Arial, sans-serif' }}>
        <Navbar />
        <Dashboard />
      </div>
    </AuthProvider>
  );
};

export default App;

