<<<<<<< HEAD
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
=======
import FormularioViaje from './components/FormularioViaje';
import ListaViajes from './components/ListaViajes';

export default function App() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '20px', color: '#333', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#0f172a', margin: '0' }}>🗺️ Mi Bitácora de Viajes</h1>
        <p style={{ color: '#64748b', fontSize: '1.2rem' }}>Registra y administra tus aventuras por el mundo</p>
      </header>
      
      <main style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', maxWidth: '1100px', margin: '0 auto' }}>
        {/* Columna Izquierda: Formulario CRUD */}
        <section>
          <FormularioViaje />
        </section>

        {/* Columna Derecha: Lista Dinámica de Viajes */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ color: '#0f172a', borderBottom: '2px solid #cbd5e1', paddingBottom: '10px', marginTop: '0' }}>
            Mis Últimos Destinos
          </h2>
          <ListaViajes />
        </section>
      </main>
    </div>
>>>>>>> 244da35 (ft: implementacion de ListaViajes dinámica con estados de carga, error y UI layout)
  );
}