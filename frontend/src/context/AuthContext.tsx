import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

// 1. Interfaces estrictas y auto-contenidas (Sin depender de archivos externos) [cite: 782]
export interface LoginResponse {
  usuario: { nombre: string; email: string; rol: string };
  token: string;
}

export interface AuthContextType {
  usuario: { nombre: string; email: string; rol: string } | null;
  login: (data: LoginResponse) => void;
  logout: () => void;
}

// 2. Creación del contexto
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 3. Proveedor del Contexto
export function AuthProvider({ children }: { children: ReactNode }) {
  
  // Inicialización perezosa: lee el disco duro para persistir sesión [cite: 717]
  const [usuario, setUsuario] = useState<{ nombre: string; email: string; rol: string } | null>(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    return usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
  });

  const login = (data: LoginResponse) => {
    localStorage.setItem('token', data.token); 
    localStorage.setItem('usuario', JSON.stringify(data.usuario)); 
    setUsuario(data.usuario);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 4. Hook personalizado para el resto de la Bitácora [cite: 717]
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
};