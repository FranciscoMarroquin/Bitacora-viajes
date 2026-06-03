import { Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Contextos y Providers (Nivel Excelente) [cite: 742, 744]
import { AuthProvider } from './context/AuthContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Componentes
import Navbar from './components/Navbar';
import RutaProtegida from './components/ProtectedRoute'; // Asegúrate del nombre correcto
import Login from './components/Login';

// Vistas
import VistaViajes from './pages/Dashboard';
import FormularioViaje from './pages/CrearViaje';
import VistaAdmin from './components/VistaAdmin'; // O el nombre que tenga el archivo de Cristian

const queryClient = new QueryClient();

export default function App() {
  return (
    // 1. Envolvemos con el gestor de estado asíncrono y autenticación [cite: 735, 744]
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        
        {/* 2. Navbar global fuera de las rutas */}
        <Navbar />
        
        <main style={{ width: '100%', minHeight: 'calc(100vh - 80px)' }}>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            {/* 3. Rutas Privadas y de Rol [cite: 742, 751] */}
            <Route path="/" element={<RutaProtegida><VistaViajes /></RutaProtegida>} />
            <Route path="/nuevo" element={<RutaProtegida><FormularioViaje /></RutaProtegida>} />
            <Route path="/admin" element={<RutaProtegida><VistaAdmin /></RutaProtegida>} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        
        {/* 4. Notificaciones Globales [cite: 744] */}
        <ToastContainer position="bottom-right" autoClose={4000} theme="colored" />

      </AuthProvider>
    </QueryClientProvider>
  );
}