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
import { Routes, Route } from 'react-router-dom'; // 🛑 Eliminamos BrowserRouter de aquí
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Contexto Global
import { AuthProvider } from './context/AuthContext';

// Componentes y Escudos
import Navbar from './components/Navbar';
import RutaProtegida from './components/RutaProtegida';

// Vistas
import Login from './components/Login';
import VistaViajes from './components/VistaViajes';
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
import FormularioViaje from './components/FormularioViaje';
import VistaAdmin from './components/VistaAdmin';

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
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
<<<<<<< HEAD
        <Router>
          <Navbar />
          
          <main style={{ width: '100%', minHeight: 'calc(100vh - 80px)' }}>
            <Routes>
              {/* RUTA PÚBLICA */}
              <Route path="/login" element={<Login />} />
              
              {/* RUTAS PROTEGIDAS [cite: 742] */}
              <Route path="/" element={<RutaProtegida><VistaViajes /></RutaProtegida>} />
              <Route path="/nuevo" element={<RutaProtegida><FormularioViaje /></RutaProtegida>} />
              
              {/* RUTA PROTEGIDAS POR ROL (RBAC) [cite: 751] */}
              <Route path="/admin" element={<RutaProtegida><VistaAdmin /></RutaProtegida>} />
            </Routes>
<<<<<<< HEAD
          </LayoutPrincipal>
        } />
      </Routes>
    </BrowserRouter>
>>>>>>> ffba967 (ft: feat: implementacion nivel excelente (dark mode, search filter, metrics dashboard))
=======
          </main>
          
          <ToastContainer position="bottom-right" autoClose={4000} theme="colored" />
        </Router>
=======
        {/* 🛑 Eliminamos la etiqueta <Router>, Cristian ya la maneja desde main.tsx */}
        <Navbar />
        
        <main style={{ width: '100%', minHeight: 'calc(100vh - 80px)' }}>
          <Routes>
            {/* RUTA PÚBLICA */}
            <Route path="/login" element={<Login />} />
            
            {/* RUTAS PROTEGIDAS [cite: 742] */}
            <Route path="/" element={<RutaProtegida><VistaViajes /></RutaProtegida>} />
            <Route path="/nuevo" element={<RutaProtegida><FormularioViaje /></RutaProtegida>} />
            
            {/* RUTA PROTEGIDAS POR ROL (RBAC) [cite: 751] */}
            <Route path="/admin" element={<RutaProtegida><VistaAdmin /></RutaProtegida>} />
          </Routes>
        </main>
        
        <ToastContainer position="bottom-right" autoClose={4000} theme="colored" />
>>>>>>> 865c9b3 (fix: importar estilos globales y UI)
      </AuthProvider>
    </QueryClientProvider>
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
  );
}