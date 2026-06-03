import { useState, type ReactNode } from 'react';
import type { LoginResponse, User } from '../types/auth.types';
import { AuthContext } from './auth-context';

const getSavedUser = (): User | null => {
  const savedUser = localStorage.getItem('user');

  if (!savedUser) return null;

  try {
    return JSON.parse(savedUser) as User;
  } catch {
    localStorage.removeItem('user');
    return null;
  }
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(getSavedUser);
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem('token')
  );

  const isAuthenticated = Boolean(user && token);

  const login = ({ user: userData, token: tokenValue }: LoginResponse) => {
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', tokenValue);
    setUser(userData);
    setToken(tokenValue);
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
