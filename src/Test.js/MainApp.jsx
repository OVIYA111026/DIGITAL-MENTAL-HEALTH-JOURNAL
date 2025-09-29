import React from 'react';
import { ThemeProvider, useTheme } from './ThemeManager';
import ColorTimer from './ColorTimer';
const ContentWrapper = () => {
  const { theme, styles, toggleTheme } = useTheme();

  const containerStyle = {
    ...styles,
    minHeight: '100vh',
    padding: '50px',
    transition: 'background-color 0.5s, color 0.5s',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif'
  };
  return (
    <div style={containerStyle}>
      <h1>Theme and Timer Management</h1>
      
   
      <button 
        onClick={toggleTheme} 
        
      >
        Toggle to {theme === 'light' ? 'Dark' : 'Light'}
      </button>
      <ColorTimer />
    </div>
  );
};
const MainApp = () => {
  return (
    <ThemeProvider>
      <ContentWrapper />
    </ThemeProvider>
  );
};
export default MainApp;