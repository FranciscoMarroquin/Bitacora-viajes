import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import clienteAxios from '../api/axiosClient';
import TarjetaViaje, { type Viaje } from './TarjetaViaje';

function TarjetaSkeleton() {
  return (
    <div style={{
      backgroundColor: 'rgba(255,255,255,0.1)',
      height: '350px',
      borderRadius: '12px',
      animation: 'pulse 1.5s infinite',
      border: '1px solid var(--border-color)'
    }} />
  );
}

export default function ListaViajes({ terminoBusqueda = '' }: { terminoBusqueda?: string }) {
  const { data: viajes = [], isLoading: cargando, error, refetch } = useQuery<Viaje[]>({
    queryKey: ['misViajes'],
    queryFn: async () => {
      const respuesta = await clienteAxios.get<Viaje[]>('/viajes');
      return respuesta.data;
    }
  });

  const manejarEliminacion = async (idEliminado: string) => {
    await clienteAxios.delete(`/viajes/${idEliminado}`);
    await refetch();
  };

  const viajesFiltrados = useMemo(() => {
    if (!terminoBusqueda) return viajes;
    const busqueda = terminoBusqueda.toLowerCase();

    return viajes.filter((viaje) => {
      const titulo = viaje.titulo ?? viaje.title ?? viaje.destination ?? viaje.destino ?? '';
      const ubicacion = viaje.ubicacion ?? viaje.destination ?? viaje.destino ?? '';

      return (
        titulo.toLowerCase().includes(busqueda) ||
        ubicacion.toLowerCase().includes(busqueda)
      );
    });
  }, [viajes, terminoBusqueda]);

  return (
    <>
      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>

      {cargando && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          <TarjetaSkeleton />
          <TarjetaSkeleton />
          <TarjetaSkeleton />
        </div>
      )}

      {error && !cargando && (
        <div style={{ backgroundColor: 'rgba(220, 38, 38, 0.15)', color: '#fca5a5', padding: '20px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold', border: '1px solid rgba(220, 38, 38, 0.4)' }}>
          Error al conectar con la torre de control.
        </div>
      )}

      {!cargando && !error && viajesFiltrados.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          backgroundColor: 'var(--tarjeta-bg)',
          backdropFilter: 'blur(10px)',
          borderRadius: '12px',
          border: '1px dashed var(--border-color)'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '15px' }}>🔍</div>
          <h3 style={{ color: 'var(--texto-principal)', fontSize: '1.5rem', margin: '0 0 10px 0' }}>No encontramos aventuras</h3>
          <p style={{ color: 'var(--texto-secundario)' }}>Intenta buscar con otra palabra o sella un nuevo pasaporte.</p>
        </div>
      )}

      {!cargando && !error && viajesFiltrados.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {viajesFiltrados.map((viaje) => (
            <TarjetaViaje
              key={viaje._id}
              viaje={viaje}
              onDelete={manejarEliminacion}
            />
          ))}
        </div>
      )}
    </>
  );
}
