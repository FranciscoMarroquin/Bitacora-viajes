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
import FormularioViaje from './components/FormularioViaje';
import Login from './pages/Login';

export default function App() {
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

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/*" element={
          <LayoutPrincipal>
            <Routes>
              
              <Route path="/" element={
                <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', ...glassStyle, padding: '20px 30px', flexWrap: 'wrap', gap: '15px' }}>
                    <h1 style={{ color: '#0f172a', fontSize: '2rem', margin: 0, fontWeight: '800' }}>📸 Mis Destinos</h1>
                    
                    {/* Barra de Búsqueda Dinámica [cite: 751] */}
                    <div style={{ position: 'relative', width: '300px' }}>
                      <span style={{ position: 'absolute', left: '12px', top: '10px' }}>🔍</span>
                      <input 
                        type="text" 
                        placeholder="Buscar por lugar o título..." 
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                        style={{ width: '100%', padding: '10px 10px 10px 35px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem' }}
                      />
                    </div>
                  </div>
                  
                  {/* Pasamos el término de búsqueda al componente [cite: 263] */}
                  <ListaViajes terminoBusqueda={busqueda} />
                </div>
              } />

              <Route path="/nuevo" element={
                <div style={{ maxWidth: '650px', margin: '0 auto', ...glassStyle }}>
                  <h1 style={{ color: '#0f172a', fontSize: '2.2rem', marginTop: 0, marginBottom: '20px', textAlign: 'center', fontWeight: '800' }}>Registrar Aventura</h1>
                  <FormularioViaje />
                </div>
              } />
              
              {/* Dashboard de Métricas Coqueto [cite: 751] */}
              <Route path="/estadisticas" element={
                <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                  <div style={{ ...glassStyle, textAlign: 'center', marginBottom: '30px' }}>
                    <h1 style={{ color: '#0f172a', fontSize: '2.5rem', margin: '0 0 10px 0' }}>📊 Panel de Viajero</h1>
                    <p style={{ color: '#64748b', fontSize: '1.1rem' }}>Tu historial de exploración por el mundo</p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                    <div style={{ ...glassStyle, textAlign: 'center', borderTop: '5px solid #0ea5e9' }}>
                      <div style={{ fontSize: '3rem' }}>🗺️</div>
                      <h2 style={{ fontSize: '2.5rem', color: '#0f172a', margin: '10px 0' }}>12</h2>
                      <p style={{ color: '#64748b', fontWeight: 'bold' }}>Viajes Registrados</p>
                    </div>
                    <div style={{ ...glassStyle, textAlign: 'center', borderTop: '5px solid #10b981' }}>
                      <div style={{ fontSize: '3rem' }}>📍</div>
                      <h2 style={{ fontSize: '2.5rem', color: '#0f172a', margin: '10px 0' }}>8</h2>
                      <p style={{ color: '#64748b', fontWeight: 'bold' }}>Países Visitados</p>
                    </div>
                    <div style={{ ...glassStyle, textAlign: 'center', borderTop: '5px solid #f97316' }}>
                      <div style={{ fontSize: '3rem' }}>📸</div>
                      <h2 style={{ fontSize: '2.5rem', color: '#0f172a', margin: '10px 0' }}>45</h2>
                      <p style={{ color: '#64748b', fontWeight: 'bold' }}>Fotos Capturadas</p>
                    </div>
                  </div>
                </div>
              } />

            </Routes>
          </LayoutPrincipal>
        } />
      </Routes>
    </BrowserRouter>
>>>>>>> ffba967 (ft: feat: implementacion nivel excelente (dark mode, search filter, metrics dashboard))
  );
}