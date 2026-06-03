
import { Navigate } from 'react-router-dom';
import { ReactNode } from 'react';
export default function RutaProtegida({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  
  // Si no hay sesión, lo pateamos a la pantalla de login inmediatamente [cite: 686, 742]
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}