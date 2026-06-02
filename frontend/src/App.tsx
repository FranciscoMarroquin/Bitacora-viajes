<<<<<<< HEAD
<<<<<<< HEAD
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
=======
import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LayoutPrincipal from './layouts/LayoutPrincipal';
>>>>>>> ffba967 (ft: feat: implementacion nivel excelente (dark mode, search filter, metrics dashboard))
import ListaViajes from './components/ListaViajes';
=======
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// 1. Contexto Global de Autenticación [cite: 742]
import { AuthProvider } from './context/AuthContext';

// 2. Componentes de UI e Infraestructura
import Navbar from './components/Navbar';
import RutaProtegida from './components/RutaProtegida';

// 3. Vistas Principales (Tus obras de arte)
import Login from './components/Login';
import VistaViajes from './components/VistaViajes';
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
import FormularioViaje from './components/FormularioViaje';

// Instanciamos el cliente de caché para Skeletons y Peticiones [cite: 744]
const queryClient = new QueryClient();

export default function App() {
<<<<<<< HEAD
  // Estado para la barra de búsqueda que le pasaremos a la lista [cite: 270]
  const [busqueda, setBusqueda] = useState('');

<<<<<<< HEAD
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
=======
  const glassStyle = {
    background: 'rgba(255, 255, 255, 0.85)', backdropFilter: 'blur(16px)',
    borderRadius: '16px', padding: '30px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
  };

=======
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
  return (
    // Proveedor de Caché y Estado de Red
    <QueryClientProvider client={queryClient}>
      
      {/* Proveedor de Identidad del Usuario [cite: 742] */}
      <AuthProvider>
        
        {/* Enrutador Principal */}
        <Router>
          
          {/* El Navbar ahora es inteligente: desaparecerá mágicamente en la pantalla de Login */}
          <Navbar />
          
          <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', paddingBottom: '40px' }}>
            <Routes>
              
              {/* ========================================== */}
              {/* RUTA PÚBLICA (La puerta de entrada inmersiva) */}
              {/* ========================================== */}
              <Route path="/login" element={<Login />} />
              
              {/* ========================================== */}
              {/* RUTAS PROTEGIDAS (Nivel Excelente en Rúbrica) [cite: 742] */}
              {/* ========================================== */}
              <Route 
                path="/" 
                element={
                  <RutaProtegida>
                    <VistaViajes />
                  </RutaProtegida>
                } 
              />
              
              <Route 
                path="/nuevo" 
                element={
                  <RutaProtegida>
                    <FormularioViaje />
                  </RutaProtegida>
                } 
              />

            </Routes>
<<<<<<< HEAD
          </LayoutPrincipal>
        } />
      </Routes>
    </BrowserRouter>
>>>>>>> ffba967 (ft: feat: implementacion nivel excelente (dark mode, search filter, metrics dashboard))
=======
          </main>
          
          {/* Contenedor Maestro de Notificaciones (Toasts) [cite: 744] */}
          <ToastContainer position="bottom-right" autoClose={4000} theme="colored" />
          
        </Router>
      </AuthProvider>
    </QueryClientProvider>
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
  );
}