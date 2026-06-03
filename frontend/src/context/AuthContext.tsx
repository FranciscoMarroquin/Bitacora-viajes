import { useState, type ReactNode } from 'react';
import type { AuthLoginPayload, User } from '../types/auth.types';
import { AuthContext } from './auth-context';

const normalizeUser = (rawUser: unknown): User | null => {
  if (!rawUser || typeof rawUser !== 'object') return null;

  const candidate = rawUser as {
    id?: string;
    _id?: string;
    name?: string;
    nombre?: string;
    email?: string;
    role?: string;
    rol?: string;
  };

  if (!candidate.email) return null;

  return {
    id: candidate.id ?? candidate._id ?? '',
    name: candidate.name ?? candidate.nombre ?? candidate.email,
    email: candidate.email,
    role: candidate.role ?? candidate.rol ?? 'user',
  };
};

const readStoredUser = () => {
  const savedUser = localStorage.getItem('user') ?? localStorage.getItem('usuario');
  if (!savedUser) return null;

  try {
    return normalizeUser(JSON.parse(savedUser));
  } catch {
    localStorage.removeItem('user');
    localStorage.removeItem('usuario');
    return null;
  }
};

const normalizeLoginPayload = (data: AuthLoginPayload) => {
  const rawUser = 'user' in data ? data.user : data.usuario;
  return {
    token: data.token,
    user: normalizeUser(rawUser),
  };
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readStoredUser());
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));

  const login = (data: AuthLoginPayload) => {
    const normalized = normalizeLoginPayload(data);
    if (!normalized.user) return;

    localStorage.setItem('user', JSON.stringify(normalized.user));
    localStorage.removeItem('usuario');
    localStorage.setItem('token', normalized.token);

    setUser(normalized.user);
    setToken(normalized.token);
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('usuario');
    localStorage.removeItem('token');
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: Boolean(user && token), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
