import React from 'react';
import { useQuery } from '@tanstack/react-query';
// import clienteAxios from '../api/axiosClient'; // Pendiente de Cristian

// 1. Contrato de Datos (TypeScript) actualizado
interface Viaje {
  _id: string;
  titulo: string;
  ubicacion: string;
  fechaVisita: string;
  descripcion: string;
  satisfaccion: number; // Modificado de 'calificacion' a 'satisfaccion'
  imagenUrl?: string;
}

// 2. Función de obtención de datos (Simulada por ahora)
const fetchViajes = async (): Promise<Viaje[]> => {
  // Simulando red (2 segundos) y estado vacío para ver tu diseño:
  return new Promise((resolve) => setTimeout(() => resolve([]), 2000)); 
};

export default function VistaViajes() {
  const { data: viajes, isLoading, error, refetch } = useQuery({
    queryKey: ['viajes'],
    queryFn: fetchViajes,
  });

  // Estilos Glassmorphism adaptados para fondo de imagen
  const glassCardStyle = {
    padding: '20px', borderRadius: '15px',
    border: '1px solid rgba(255, 255, 255, 0.5)',
    backgroundColor: 'rgba(255, 255, 255, 0.85)', // Más opaco para legibilidad
    boxShadow: '0 8px 32px rgba(31, 38, 135, 0.15)',
    backdropFilter: 'blur(12px)', transition: 'all 0.3s ease'
  };

  const btnStyle = {
    padding: '10px 20px', background: 'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)',
    color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer',
    fontWeight: 'bold', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
  };

  // Contenedor principal con la imagen de fondo estricta
  const containerStyle = {
    backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop')",
    backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed',
    minHeight: '100vh', width: '100%', padding: '30px 20px'
  };

  // ==========================================
  // ESTADO 1: CARGA (Skeletons) [cite: 744]
  // ==========================================
  if (isLoading) {
    return (
      <div style={containerStyle}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ color: '#fff', marginBottom: '20px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Cargando tu diario... ✈️</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
            {[1-3].map((i) => (
              <div key={i} style={{ ...glassCardStyle, animation: 'pulse 1.5s infinite', opacity: 0.8 }}>
                <div style={{ width: '100%', height: '180px', background: 'rgba(148, 163, 184, 0.4)', borderRadius: '10px', marginBottom: '15px' }} />
                <div style={{ width: '80%', height: '24px', background: 'rgba(148, 163, 184, 0.4)', borderRadius: '4px', marginBottom: '10px' }} />
                <div style={{ width: '50%', height: '16px', background: 'rgba(148, 163, 184, 0.4)', borderRadius: '4px' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // ESTADO 2: ERROR CON REINTENTO [cite: 744]
  // ==========================================
  if (error) {
    return (
      <div style={containerStyle}>
        <div style={{ ...glassCardStyle, textAlign: 'center', margin: '40px auto', maxWidth: '500px', backgroundColor: 'rgba(254, 226, 226, 0.95)', border: '1px solid #f87171' }}>
          <h3 style={{ color: '#b91c1c', fontSize: '1.5rem', marginBottom: '10px' }}>❌ Perdimos la brújula</h3>
          <p style={{ color: '#991b1b', marginBottom: '20px' }}>{(error as Error).message || 'No pudimos cargar tu diario.'}</p>
          <button onClick={() => refetch()} style={{ ...btnStyle, background: '#ef4444', boxShadow: 'none' }}>
            🔄 Reintentar conexión
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // ESTADO 3: VACÍO (Empty State) [cite: 745]
  // ==========================================
  if (!viajes || viajes.length === 0) {
    return (
      <div style={containerStyle}>
        <div style={{ ...glassCardStyle, textAlign: 'center', margin: '40px auto', maxWidth: '600px', padding: '50px 20px', borderStyle: 'dashed', borderWidth: '2px', borderColor: '#0ea5e9' }}>
          <div style={{ fontSize: '4rem', marginBottom: '15px' }}>🎒</div>
          <h2 style={{ color: '#0f172a', marginBottom: '10px' }}>Tu Diario En Modo Avión está en blanco</h2>
          <p style={{ color: '#475569', marginBottom: '25px', fontWeight: '500' }}>Aún no tienes aventuras registradas. ¡Es hora de explorar el mundo!</p>
          <button style={btnStyle} onClick={() => window.location.href = '/nuevo'}>
            + Registrar mi primer viaje
          </button>
        </div>
      </div>
    );
  }

  // ==========================================
  // ESTADO 4: ÉXITO (Lista Renderizada)
  // ==========================================
  return (
    <div style={containerStyle}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
          <h1 style={{ color: '#ffffff', textShadow: '0 2px 10px rgba(0,0,0,0.6)', fontWeight: '900', fontSize: '2.5rem' }}>
            ✈️ Diario En Modo Avión
          </h1>
          <button style={btnStyle} onClick={() => window.location.href = '/nuevo'}>+ Nueva Aventura</button>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
          {viajes.map((viaje) => (
            <div key={viaje._id} style={glassCardStyle}>
              <div style={{ width: '100%', height: '180px', borderRadius: '10px', overflow: 'hidden', marginBottom: '15px', backgroundColor: 'rgba(14, 165, 233, 0.1)', position: 'relative' }}>
                {viaje.imagenUrl ? (
                  <img src={viaje.imagenUrl} alt={viaje.titulo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', fontSize: '3rem', opacity: 0.5 }}>📸</div>
                )}
                {/* Renderizado de Satisfacción */}
                <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(255,255,255,0.9)', padding: '4px 8px', borderRadius: '20px', fontWeight: 'bold', fontSize: '0.8rem', color: '#f59e0b' }}>
                  {Array(viaje.satisfaccion).fill('★').join('')}
                </div>
              </div>
              <h3 style={{ color: '#0f172a', margin: '0 0 5px 0' }}>{viaje.titulo}</h3>
              <p style={{ color: '#0ea5e9', fontSize: '0.9rem', fontWeight: 'bold', margin: '0 0 10px 0' }}>📍 {viaje.ubicacion} • 📅 {new Date(viaje.fechaVisita).toLocaleDateString()}</p>
              <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: '1.5' }}>{viaje.descripcion}</p>
              
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button style={{ flex: 1, padding: '8px', background: 'transparent', border: '1px solid #0ea5e9', color: '#0ea5e9', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Editar</button>
                <button style={{ flex: 1, padding: '8px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', color: '#ef4444', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Eliminar</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}