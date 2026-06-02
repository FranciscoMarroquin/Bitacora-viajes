<<<<<<< HEAD
// ==========================================
// CÓDIGO FUSIONADO: src/context/AuthContext.tsx
// ==========================================
import React, { createContext, useContext, useState } from 'react';
// 1. Respetamos la importación de tipos de Cristian (Arquitectura TS limpia)
import type { AuthContextType } from '../types/auth.types';

// 2. Usamos la declaración exacta de Cristian
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // 3. Tu estado, pero con "Inicialización Perezosa". 
  // Esto lee el disco duro para que si el usuario recarga la página, ¡siga logueado! [cite: 685, 717]
  const [usuario, setUsuario] = useState<{ nombre: string; email: string; rol: string } | null>(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    return usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
  });

  // 4. Tu "loginSimulado" evolucionado a un Login de Producción (Core Mínimo) [cite: 718, 735]
  const login = (data: { usuario: { nombre: string; email: string; rol: string }, token: string }) => {
    localStorage.setItem('token', data.token); // Guardamos el JWT sagrado para los interceptores de Axios
    localStorage.setItem('usuario', JSON.stringify(data.usuario)); // Guardamos los datos del usuario
    setUsuario(data.usuario);
  };

  // 5. Tu función de logout, mejorada para purgar el disco duro [cite: 718]
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
=======
import React, { createContext, useContext, useState } from 'react';

interface AuthContextType {
  usuario: { nombre: string; email: string; rol: string } | null;
  loginSimulado: (userData: { nombre: string; email: string; rol: string }) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<{ nombre: string; email: string; rol: string } | null>(null);

  // La función ahora recibe dinámicamente quién inició sesión [cite: 684, 751]
  const loginSimulado = (userData: { nombre: string; email: string; rol: string }) => {
    setUsuario(userData);
  };

  const logout = () => {
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
    setUsuario(null);
  };

  return (
<<<<<<< HEAD
    // Proveemos el estado y las funciones reales al resto de tu Bitácora
    <AuthContext.Provider value={{ usuario, login, logout }}>
=======
    <AuthContext.Provider value={{ usuario, loginSimulado, logout }}>
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
      {children}
    </AuthContext.Provider>
  );
}

<<<<<<< HEAD
// 6. Tu Hook personalizado se mantiene intacto (¡Es una práctica Excelente!) [cite: 717]
=======
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
};