
import React, { createContext, useState, useContext, useCallback, useEffect } from 'react';
import { 
  getCurrentUser as fetchCurrentUser, 
  setCurrentUser as storeCurrentUser, 
  clearCurrentUser as removeCurrentUser,
  getUsers,
  updateUserStars as updateUserStarsInStorage
} from './users';

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(fetchCurrentUser());

  const login = (username) => {
    // Ensure users are migrated first
    getUsers(); 
    storeCurrentUser(username);
    setUser(fetchCurrentUser());
  };

  const logout = () => {
    removeCurrentUser();
    setUser(null);
  };
  
  const refreshUser = useCallback(() => {
    const freshUser = fetchCurrentUser();
    setUser(freshUser);
  }, []);

  const updateUserStars = (username, starsToAdd) => {
    const result = updateUserStarsInStorage(username, starsToAdd);
    if (result.success) {
      refreshUser();
    }
    return result;
  }

  const value = { user, login, logout, refreshUser, updateUserStars };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
