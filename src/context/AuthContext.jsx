// src/context/AuthContext.jsx

import { createContext, useContext, useState } from 'react';
import { signIn as apiSignIn } from '../api/auth.js';
import { STORAGE_KEYS } from '../utils/storageKeys.js';
import {
  getStorageItem,
  setStorageItem,
  removeStorageItem,
} from '../hooks/useLocalStorage.js';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  // Hydrate from localStorage on first render (lazy initializer runs once)
  const [token, setToken] = useState(() =>
    getStorageItem(STORAGE_KEYS.TOKEN, null)
  );
  const [user, setUser] = useState(() =>
    getStorageItem(STORAGE_KEYS.USER, null)
  );

  const isAuthenticated = Boolean(token);

  async function login(email, password) {
    const result = await apiSignIn(email, password);

    if (result.success) {
      const { token: newToken, user: newUser } = result.data;
      setStorageItem(STORAGE_KEYS.TOKEN, newToken);
      setStorageItem(STORAGE_KEYS.USER, newUser);
      setToken(newToken);
      setUser(newUser);
    }

    // Return the full result so SignInPage can read `success`/`message`
    return result;
  }

  function logout() {
    removeStorageItem(STORAGE_KEYS.TOKEN);
    removeStorageItem(STORAGE_KEYS.USER);
    setToken(null);
    setUser(null);
  }

  const value = { token, user, isAuthenticated, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook for consuming auth state/actions in components.
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}