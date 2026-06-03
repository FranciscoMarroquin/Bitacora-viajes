import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const fetchTodosLosViajes = async (): Promise<any[]> => {
  return new Promise((resolve) => setTimeout(() => resolve([
    { _id: '1', titulo: 'Verano en Cancún', autorEmail: 'juan@viajes.com', fechaVisita: '2026-06-01' },
    { _id: '2', titulo: 'Explorando Madrid', autorEmail: 'cristian@viajes.com', fechaVisita: '2026-05-20' },
  ]), 1500)); 
};

export default function VistaAdmin() {
  const { usuario } = useAuth();
  const { data: viajesGenerales, isLoading } = useQuery({ queryKey: ['admin-viajes'], queryFn: fetchTodosLosViajes });

  // Escudo RBAC: Expulsa a cualquiera que no sea "admin" [cite: 602, 690]
  if (usuario?.rol !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const glassCard = {
    padding: '20px', borderRadius: '15px', border: '1px solid var(--border-color)',
    backgroundColor: 'var(--tarjeta-bg)', backdropFilter: 'blur(10px)', color: 'var(--texto-principal)',
    boxShadow: 'var(--sombra)', transition: 'all 0.4s ease'
  };

  return (
    <div style={{ padding: '30px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ color: 'white', fontSize: '2.5rem', marginBottom: '10px', textShadow: '0 2px 5px rgba(0,0,0,0.5)' }}>
        👑 Panel de Control Administrativo
      </h1>
      <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '30px', fontWeight: '500' }}>
        Vista global de moderación del sistema.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <div style={{ ...glassCard, borderLeft: '5px solid #0ea5e9' }}>
          <h3 style={{ margin: 0, color: '#0ea5e9' }}>Total Usuarios</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '900', margin: '10px 0 0 0' }}>1,245</p>
        </div>
        <div style={{ ...glassCard, borderLeft: '5px solid #10b981' }}>
          <h3 style={{ margin: 0, color: '#10b981' }}>Bitácoras Globales</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '900', margin: '10px 0 0 0' }}>{isLoading ? '...' : viajesGenerales?.length}</p>
        </div>
      </div>

      <div style={glassCard}>
        <h2 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '15px', marginBottom: '20px' }}>Moderación Reciente</h2>
        {isLoading ? <p>Sincronizando con base de datos...</p> : (
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                <th style={{ padding: '15px 10px' }}>Título</th>
                <th>Autor</th>
                <th>Fecha</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {viajesGenerales?.map(v => (
                <tr key={v._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '15px 10px', fontWeight: 'bold' }}>{v.titulo}</td>
                  <td>{v.autorEmail}</td>
                  <td>{v.fechaVisita}</td>
                  <td><button style={{ padding: '8px 12px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Eliminar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}