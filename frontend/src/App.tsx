import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

import LayoutPrincipal from './layouts/LayoutPrincipal';
import RutaProtegida from './components/RutaProtegida';
import Login from './components/Login';
import Register from './pages/Register';
import ListaViajes from './components/ListaViajes';
import FormularioViaje from './components/FormularioViaje';
import EditarViaje from './components/EditarViaje';
import DetalleViaje from './components/DetalleViaje';
import VistaAdmin from './components/VistaAdmin';

const queryClient = new QueryClient();

export default function App() {
  const [busqueda, setBusqueda] = useState('');

  return (
    <ThemeProvider>
    <QueryClientProvider client={queryClient}>
      <ToastContainer
        position="top-right"
        autoClose={4000}
        theme="dark"
        toastStyle={{ fontFamily: 'DM Sans, sans-serif' }}
      />
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/*"
            element={
              <RutaProtegida>
                <LayoutPrincipal>
                  <Routes>

                    {/* ── Dashboard / Mis Destinos ── */}
                    <Route path="/" element={
                      <div>
                        {/* Header de la sección */}
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '28px',
                          flexWrap: 'wrap',
                          gap: '16px',
                        }}>
                          <div>
                            <h1 style={{
                              fontFamily: 'Syne, sans-serif',
                              fontWeight: 800,
                              fontSize: '2rem',
                              color: '#f0f6ff',
                              margin: 0,
                            }}>
                              🗺️ Mis Destinos
                            </h1>
                            <p style={{ color: '#64748b', margin: '4px 0 0', fontSize: '0.95rem' }}>
                              Tu historial de aventuras
                            </p>
                          </div>

                          {/* Buscador */}
                          <div style={{ position: 'relative', width: '280px' }}>
                            <span style={{
                              position: 'absolute', left: '13px', top: '50%',
                              transform: 'translateY(-50%)', fontSize: '1rem',
                              pointerEvents: 'none',
                            }}>🔍</span>
                            <input
                              type="text"
                              placeholder="Buscar destino..."
                              value={busqueda}
                              onChange={(e) => setBusqueda(e.target.value)}
                              style={{
                                width: '100%',
                                padding: '11px 14px 11px 38px',
                                background: 'rgba(17,31,58,0.8)',
                                border: '1px solid rgba(255,255,255,0.12)',
                                borderRadius: '10px',
                                color: '#f0f6ff',
                                fontSize: '0.93rem',
                                outline: 'none',
                              }}
                            />
                          </div>
                        </div>

                        <ListaViajes terminoBusqueda={busqueda} />
                      </div>
                    } />

                    {/* ── Nueva Aventura ── */}
                    <Route path="/nuevo" element={
                      <div style={{ maxWidth: '680px', margin: '0 auto' }}>
                        <FormularioViaje />
                      </div>
                    } />

                    {/* ── Estadísticas ── */}
                    <Route path="/estadisticas" element={
                      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
                        <div style={{ marginBottom: '28px' }}>
                          <h1 style={{
                            fontFamily: 'Syne, sans-serif', fontWeight: 800,
                            fontSize: '2rem', color: '#f0f6ff', margin: 0,
                          }}>📊 Panel de Viajero</h1>
                          <p style={{ color: '#64748b', margin: '4px 0 0' }}>Tu historial de exploración</p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
                          {[
                            { icon: '🗺️', num: '—', label: 'Viajes Registrados', color: '#06b6d4' },
                            { icon: '📍', num: '—', label: 'Países Visitados', color: '#14b8a6' },
                            { icon: '📸', num: '—', label: 'Fotos Capturadas', color: '#f59e0b' },
                          ].map((stat) => (
                            <div key={stat.label} style={{
                              background: 'rgba(17,31,58,0.7)',
                              borderRadius: '16px',
                              padding: '28px 24px',
                              border: `1px solid rgba(255,255,255,0.08)`,
                              borderTop: `3px solid ${stat.color}`,
                              textAlign: 'center',
                            }}>
                              <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{stat.icon}</div>
                              <div style={{
                                fontFamily: 'Syne, sans-serif', fontWeight: 800,
                                fontSize: '2.2rem', color: '#f0f6ff', marginBottom: '6px',
                              }}>{stat.num}</div>
                              <div style={{ color: '#94a3b8', fontSize: '0.9rem', fontWeight: 500 }}>{stat.label}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    } />

                    {/* ── Admin ── */}
                    <Route path="/admin" element={<VistaAdmin />} />

                    {/* ── Detalle de viaje ── */}
                    <Route path="/viaje/:id" element={<DetalleViaje />} />

                    {/* ── Editar viaje ── */}
                    <Route path="/editar/:id" element={<EditarViaje />} />

                    <Route path="*" element={<Navigate to="/" replace />} />

                  </Routes>
                </LayoutPrincipal>
              </RutaProtegida>
            }
          />
        </Routes>
      </AuthProvider>
    </QueryClientProvider>
    </ThemeProvider>
  );
}
