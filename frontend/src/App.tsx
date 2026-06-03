import { Navigate, Route, Routes } from 'react-router-dom';
// 1. IMPORTAMOS EL CEREBRO DE LA AUTENTICACIÓN [cite: 684, 717]
import { AuthProvider } from './context/AuthContext'; 

import { ProtectedRoute } from './components/ProtectedRoute';

import Login from './components/Login'; // <-- Cámbialo a './components/Login' si realmente vive ahí
import Registro from './pages/Register';
import Dashboard from './pages/Dashboard';
import CrearViaje from './pages/CrearViaje';

export default function App() {
  return (
    // 3. ENVOLVEMOS TODA LA APLICACIÓN PARA CUMPLIR EL ELEMENTO #9 [cite: 735]
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        {/* Rutas Privadas protegidas por el Token [cite: 686] */}
        <Route
          path="/viajes"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route 
          path="/viajes/nuevo"
          element={
            <ProtectedRoute>
              <CrearViaje />
            </ProtectedRoute>
          }
        />
        
        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to="/viajes" replace />} />
      </Routes>
    </AuthProvider>
  );
}