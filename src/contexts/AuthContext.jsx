import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuthStatus = () => {
      const token = sessionStorage.getItem('authToken');
      if (token) {
        setIsAuthenticated(true);
        setCurrentUser({ token });
      }
      setIsLoading(false);
    };

    checkAuthStatus();
  }, []);

  const login = (token, userInfo = null) => {
    sessionStorage.setItem('authToken', token);
    setIsAuthenticated(true);
    setCurrentUser({ token, ...userInfo });
  };

  const logout = () => {
    sessionStorage.removeItem('authToken');
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  const getToken = () => {
    return sessionStorage.getItem('authToken');
  };

  const authContextValue = {
    isAuthenticated,
    currentUser,
    isLoading,
    login,
    logout,
    getToken
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;