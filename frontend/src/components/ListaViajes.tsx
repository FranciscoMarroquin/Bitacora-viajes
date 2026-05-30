import { useState, useEffect } from 'react';
// Importamos tu cliente Axios configurado [2]
import clienteAxios from '../api/axiosClient';
import TarjetaViaje from './TarjetaViaje';

export default function ListaViajes() {
  // 1. ESTADOS FUNDAMENTALES [3]
  const [viajes, setViajes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 2. EFECTO PARA OBTENER LOS VIAJES [4]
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

  // 3. LÓGICA DE ACTUALIZACIÓN OPTIMISTA (Rúbrica Nivel Excelente) [1]
  // La definimos ANTES de los retornos para que sea accesible
  const manejarEliminacion = (idEliminado: string) => {
    setViajes(viajesAnteriores => viajesAnteriores.filter((v: any) => v._id !== idEliminado));
  };

  // 4. RENDERIZADO CONDICIONAL (Feedback visual) [1, 5]
  if (cargando) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#64748b', fontWeight: 'bold' }}>
        ⏳ Desempolvando tu bitácora...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ backgroundColor: '#fee2e2', color: '#dc2626', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
        ❌ {error}
      </div>
    );
  }

  if (viajes.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8', border: '2px dashed #cbd5e1', borderRadius: '8px' }}>
        ✈️ Aún no tienes destinos registrados. ¡Anímate a crear el primero a tu izquierda!
      </div>
    );
  }

  // 5. RENDERIZADO DE ÉXITO ÚNICO [6]
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
      {viajes.map((viaje: any) => (
        <TarjetaViaje 
          key={viaje._id} 
          viaje={viaje} 
          onEliminar={manejarEliminacion} 
        />
      ))}
    </div>
  );
}