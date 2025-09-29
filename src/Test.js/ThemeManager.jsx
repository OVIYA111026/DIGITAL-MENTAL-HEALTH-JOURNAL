import React, { createContext, useContext, useState } from 'react';
const ThemeContext = createContext();
export const useTheme = () => {
  return useContext(ThemeContext);
};
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light'); 

  const toggleTheme = () => {
    setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
  };
  const themeStyles = {
    light: {
      backgroundColor: '#ffffff',
      color: '#333333',
    },
    dark: {
      backgroundColor: '#333333',
      color: '#ffffff',
    }
  };

  const value = {
    theme,
    styles: themeStyles[theme], 
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};