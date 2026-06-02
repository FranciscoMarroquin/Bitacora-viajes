<<<<<<< HEAD
import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import Login from './pages/Login';
import Registro from './pages/Register';
import Dashboard from './pages/Dashboard';
import CrearViaje from './pages/CrearViaje';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />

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
      <Route path="*" element={<Navigate to="/viajes" replace />} />
    </Routes>
=======
import FormularioViaje from './components/FormularioViaje';

export default function App() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '20px', color: '#333' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1>🗺️ Mi Bitácora de Viajes</h1>
        <p>Registra y administra tus aventuras por el mundo</p>
      </header>
      
      <main>
        {/* Aquí inyectaremos nuestro formulario */}
        <FormularioViaje />
      </main>
    </div>
>>>>>>> e175130 (ft: andamiaje de UI y formulario de registro de viajes)
  );
}