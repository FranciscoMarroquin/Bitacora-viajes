import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RutaProtegida({ children }: { children: JSX.Element }) {
  const { usuario } = useAuth();
  
  // Si no hay sesión, lo pateamos a la pantalla de login inmediatamente [cite: 686, 742]
  if (!usuario) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}