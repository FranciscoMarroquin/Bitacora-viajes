import { useState, useEffect, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import clienteAxios from '../api/axiosClient';
import TarjetaViaje from './TarjetaViaje';

const TarjetaSkeleton = () => (
  <div style={{ backgroundColor: 'rgba(255,255,255,0.5)', height: '350px', borderRadius: '12px', animation: 'pulse 1.5s infinite' }}></div>
);

// Agregamos la propiedad de búsqueda [cite: 263]
export default function ListaViajes({ terminoBusqueda = '' }: { terminoBusqueda?: string }) {
  const [viajes, setViajes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const obtenerViajes = async () => {
      try {
        const respuesta = await clienteAxios.get('/viajes');
        setViajes(respuesta.data);
      } catch (err: any) {
        setError(err.message || 'Error al cargar los destinos');
      } finally {
        setCargando(false);
      }
    };
    obtenerViajes();
  }, []);

  const manejarEliminacion = (idEliminado: string) => {
    setViajes(prev => prev.filter((v: any) => v._id !== idEliminado));
  };

  // 🧠 Lógica Avanzada: Filtrado dinámico en memoria con useMemo [cite: 380, 751]
  const viajesFiltrados = useMemo(() => {
    if (!terminoBusqueda) return viajes;
    const busqueda = terminoBusqueda.toLowerCase();
    return viajes.filter((v: any) => 
      v.titulo.toLowerCase().includes(busqueda) || 
      v.ubicacion.toLowerCase().includes(busqueda)
    );
  }, [viajes, terminoBusqueda]);

  return (
    <>
      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }`}</style>
      
      {cargando && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          <TarjetaSkeleton /><TarjetaSkeleton /><TarjetaSkeleton />
        </div>
      )}

      {error && !cargando && (
        <div style={{ backgroundColor: '#fee2e2', color: '#dc2626', padding: '20px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>
          ❌ {error}
        </div>
      )}

      {!cargando && !error && viajesFiltrados.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: 'rgba(255,255,255,0.8)', borderRadius: '12px' }}>
          <div style={{ fontSize: '4rem', marginBottom: '15px' }}>🔍</div>
          <h3 style={{ color: '#0f172a', fontSize: '1.5rem' }}>No encontramos aventuras</h3>
          <p style={{ color: '#64748b' }}>Intenta buscar con otra palabra o registra un nuevo destino.</p>
        </div>
      )}

      {!cargando && !error && viajesFiltrados.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {viajesFiltrados.map((viaje: any) => (
            <TarjetaViaje key={viaje._id} viaje={viaje} onEliminar={manejarEliminacion} />
          ))}
        </div>
      )}
    </>
  );
}