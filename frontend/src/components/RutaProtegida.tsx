import { Navigate } from 'react-router-dom';
import type { ReactElement } from 'react';
import { useAuth } from '../context/useAuth';

export default function RutaProtegida({ children }: { children: ReactElement }) {
  const { isAuthenticated } = useAuth();
  
  // Si no hay sesión, lo pateamos a la pantalla de login inmediatamente [cite: 686, 742]
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}
