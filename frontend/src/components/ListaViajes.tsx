import React, { useMemo } from 'react';
// Importamos el motor de caché de tu equipo [cite: 744]
import { useQuery } from '@tanstack/react-query';
import clienteAxios from '../api/axiosClient';

// Importamos TU tarjeta [cite: 235]
import TarjetaViaje from './TarjetaViaje';

// Interfaz TypeScript para recibir la prop del buscador [cite: 263]
export default function ListaViajes({ terminoBusqueda = '' }: { terminoBusqueda?: string }) {
  
  // 1. TU ESQUELETO DE CARGA (Core Mínimo #8 - Nivel Excelente) [cite: 744]
  const TarjetaSkeleton = () => (
    <div style={{ 
      backgroundColor: 'rgba(255,255,255,0.1)', 
      height: '350px', 
      borderRadius: '12px', 
      animation: 'pulse 1.5s infinite',
      border: '1px solid var(--border-color)' 
    }}></div>
  );

  // 2. CONEXIÓN AL BACKEND (Reemplaza el useEffect manual) [cite: 721, 744]
  const { data: viajes = [], isLoading: cargando, error, refetch } = useQuery({
    queryKey: ['misViajes'],
    queryFn: async () => {
      const respuesta = await clienteAxios.get('/viajes');
      return respuesta.data;
    }
  });

  // 3. LÓGICA DE ELIMINACIÓN CONECTADA A LA API [cite: 727]
  const manejarEliminacion = async (idEliminado: string) => {
    try {
      await clienteAxios.delete(`/viajes/${idEliminado}`);
      refetch(); // React Query actualiza la pantalla automáticamente sin recargar
    } catch (err) {
      console.error('Error al eliminar la bitácora:', err);
    }
  };

  // 4. LÓGICA AVANZADA DE GOYTIA: Filtrado dinámico [cite: 380, 751]
  const viajesFiltrados = useMemo(() => {
    if (!terminoBusqueda) return viajes;
    const busqueda = terminoBusqueda.toLowerCase();
    return viajes.filter((v: any) => 
      v.titulo?.toLowerCase().includes(busqueda) || 
      v.ubicacion?.toLowerCase().includes(busqueda)
    );
  }, [viajes, terminoBusqueda]);

  // 5. RENDERIZADO CONDICIONAL Y VISUAL
  return (
    <>
      {/* CSS inyectado para lograr la animación suave [cite: 401] */}
      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>
      
      {/* ESTADO 1: Cargando con Skeletons [cite: 744] */}
      {cargando && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          <TarjetaSkeleton /><TarjetaSkeleton /><TarjetaSkeleton />
        </div>
      )}

      {/* ESTADO 2: Falla de red/servidor [cite: 743] */}
      {error && !cargando && (
        <div style={{ backgroundColor: 'rgba(220, 38, 38, 0.15)', color: '#fca5a5', padding: '20px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold', border: '1px solid rgba(220, 38, 38, 0.4)' }}>
          ❌ Error al conectar con la torre de control.
        </div>
      )}

      {/* ESTADO 3: Bitácora vacía o Búsqueda sin resultados [cite: 744] */}
      {!cargando && !error && viajesFiltrados.length === 0 && (
        <div style={{ 
          textAlign: 'center', padding: '60px 20px', backgroundColor: 'var(--tarjeta-bg)', 
          backdropFilter: 'blur(10px)', borderRadius: '12px', border: '1px dashed var(--border-color)' 
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '15px' }}>🔍</div>
          <h3 style={{ color: 'var(--texto-principal)', fontSize: '1.5rem', margin: '0 0 10px 0' }}>No encontramos aventuras</h3>
          <p style={{ color: 'var(--texto-secundario)' }}>Intenta buscar con otra palabra o sella un nuevo pasaporte.</p>
        </div>
      )}

      {/* ESTADO 4: Éxito (El Grid de Tarjetas original de Goytia) [cite: 294, 423] */}
      {!cargando && !error && viajesFiltrados.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {viajesFiltrados.map((viaje: any) => (
            <TarjetaViaje 
              key={viaje._id} 
              viaje={viaje} 
              onEliminar={manejarEliminacion} 
            />
          ))}
        </div>
      )}
    </>
  );
}