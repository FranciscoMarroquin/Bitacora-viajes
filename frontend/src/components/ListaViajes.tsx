import { useState, useEffect } from 'react';
// Importamos tu cliente Axios configurado [cite: 680]
import clienteAxios from '../api/axiosClient';
import TarjetaViaje from './TarjetaViaje';

export default function ListaViajes() {
  // Definimos los 3 estados fundamentales [cite: 372]
  const [viajes, setViajes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect se ejecuta automáticamente al cargar el componente en pantalla [cite: 312]
  useEffect(() => {
    const obtenerViajes = async () => {
      try {
        // Hacemos la petición GET al backend de tus compañeros
        const respuesta = await clienteAxios.get('/viajes');
        setViajes(respuesta.data);
      } catch (err: any) {
        // Capturamos cualquier error (red caída, token inválido, etc.)
        setError(err.message || 'Error al cargar los destinos');
      } finally {
        // Sin importar si falla o tiene éxito, quitamos el estado de carga
        setCargando(false);
      }
    };

    obtenerViajes();
  }, []); // El arreglo vacío asegura que solo se ejecute una vez al montar [cite: 313]

  // RENDERIZADO CONDICIONAL (Rúbrica: Feedback visual) [cite: 291, 743]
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

  // Estado vacío: Si la petición fue exitosa pero no hay viajes en la base de datos [cite: 744]
  if (viajes.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8', border: '2px dashed #cbd5e1', borderRadius: '8px' }}>
        ✈️ Aún no tienes destinos registrados. ¡Anímate a crear el primero a tu izquierda!
      </div>
    );
  }

  // Éxito: Iteramos sobre los datos reales usando map() y renderizamos tus tarjetas [cite: 294]
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
      {viajes.map((viaje: any) => (
        <TarjetaViaje key={viaje._id} viaje={viaje} />
      ))}
    </div>
  );
} 