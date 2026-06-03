import { useState } from 'react';
// 1. ELIMINAMOS BrowserRouter de aquí
import { Routes, Route, Navigate } from 'react-router-dom';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';

import LayoutPrincipal from './layouts/LayoutPrincipal';
import RutaProtegida from './components/RutaProtegida'; 
import Login from './components/Login'; 
import ListaViajes from './components/ListaViajes';
import FormularioViaje from './components/FormularioViaje';

const queryClient = new QueryClient();

export default function App() {
  const [busqueda, setBusqueda] = useState('');

  const glassStyle = {
    background: 'var(--tarjeta-bg)', 
    backdropFilter: 'blur(16px)',
    borderRadius: '16px', 
    padding: '30px', 
    boxShadow: 'var(--sombra)',
    border: '1px solid var(--border-color)',
    transition: 'all 0.3s ease'
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ToastContainer position="top-right" autoClose={4000} />
      <AuthProvider>
        {/* 2. ELIMINAMOS EL ENVOLTORIO <BrowserRouter>, DEJAMOS SOLO <Routes> [cite: 396] */}
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route 
            path="/*" 
            element={
              <RutaProtegida>
                <LayoutPrincipal>
                  <Routes>
                    
                    <Route path="/" element={
                      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', ...glassStyle, padding: '20px 30px', flexWrap: 'wrap', gap: '15px' }}>
                          <h1 style={{ color: 'var(--texto-principal)', fontSize: '2rem', margin: 0, fontWeight: '800' }}>
                            📸 Mis Destinos
                          </h1>
                          
                          <div style={{ position: 'relative', width: '300px' }}>
                            <span style={{ position: 'absolute', left: '12px', top: '10px' }}>🔍</span>
                            <input 
                              type="text" 
                              placeholder="Buscar por lugar o título..." 
                              value={busqueda}
                              onChange={(e) => setBusqueda(e.target.value)}
                              style={{ 
                                width: '100%', padding: '10px 10px 10px 35px', borderRadius: '8px', 
                                border: '1px solid var(--border-color)', fontSize: '1rem',
                                backgroundColor: 'var(--input-bg)', color: 'var(--texto-principal)' 
                              }}
                            />
                          </div>
                        </div>
                        
                        <ListaViajes terminoBusqueda={busqueda} />
                      </div>
                    } />

                    <Route path="/nuevo" element={
                      <div style={{ maxWidth: '650px', margin: '0 auto', ...glassStyle }}>
                        <FormularioViaje />
                      </div>
                    } />
                    
                    <Route path="/estadisticas" element={
                      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <div style={{ ...glassStyle, textAlign: 'center', marginBottom: '30px' }}>
                          <h1 style={{ color: 'var(--texto-principal)', fontSize: '2.5rem', margin: '0 0 10px 0' }}>📊 Panel de Viajero</h1>
                          <p style={{ color: 'var(--texto-secundario)', fontSize: '1.1rem' }}>Tu historial de exploración por el mundo</p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                          <div style={{ ...glassStyle, textAlign: 'center', borderTop: '5px solid #0ea5e9' }}>
                            <div style={{ fontSize: '3rem' }}>🗺️</div>
                            <h2 style={{ fontSize: '2.5rem', color: 'var(--texto-principal)', margin: '10px 0' }}>12</h2>
                            <p style={{ color: 'var(--texto-secundario)', fontWeight: 'bold' }}>Viajes Registrados</p>
                          </div>
                          <div style={{ ...glassStyle, textAlign: 'center', borderTop: '5px solid #10b981' }}>
                            <div style={{ fontSize: '3rem' }}>📍</div>
                            <h2 style={{ fontSize: '2.5rem', color: 'var(--texto-principal)', margin: '10px 0' }}>8</h2>
                            <p style={{ color: 'var(--texto-secundario)', fontWeight: 'bold' }}>Países Visitados</p>
                          </div>
                          <div style={{ ...glassStyle, textAlign: 'center', borderTop: '5px solid #f97316' }}>
                            <div style={{ fontSize: '3rem' }}>📸</div>
                            <h2 style={{ fontSize: '2.5rem', color: 'var(--texto-principal)', margin: '10px 0' }}>45</h2>
                            <p style={{ color: 'var(--texto-secundario)', fontWeight: 'bold' }}>Fotos Capturadas</p>
                          </div>
                        </div>
                      </div>
                    } />

                    <Route path="*" element={<Navigate to="/" replace />} />

                  </Routes>
                </LayoutPrincipal>
              </RutaProtegida>
            } 
          />
        </Routes>
      </AuthProvider>
    </QueryClientProvider>
  );
}
