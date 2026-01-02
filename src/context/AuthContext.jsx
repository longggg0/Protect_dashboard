import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  // Initialize isAuthenticated state based on localStorage for persistence
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('isAuthenticated') === 'true'
  );

  // Function to handle successful login
  const login = (username, password) => {
    // In a real application:
    // 1. Send credentials to the server.
    // 2. Receive a JWT token upon success.
    // For this example, we just simulate success.

    if (username === 'test' && password === '1234') {
            setIsAuthenticated(true);
        localStorage.setItem('isAuthenticated', 'true');
        console.log('Login successful!');
        return true; // Indicate success
    } else {
        console.log('Login failed: Invalid credentials');
        return false; // Indicate failure
    }
  };

  // Function to handle logout
  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
    console.log('Logout successful!');
  };
  
  // Optional: Listen for storage changes across tabs (not essential but good practice)
  useEffect(() => {
    const handleStorageChange = () => {
        setIsAuthenticated(localStorage.getItem('isAuthenticated') === 'true');
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const value = {
    isAuthenticated,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};