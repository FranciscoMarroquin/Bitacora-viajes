import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import clienteAxios from '../api/axiosClient';
import TarjetaViaje, { type Viaje } from './TarjetaViaje';

// Skeleton card
function TarjetaSkeleton() {
  return (
    <div style={{
      background: 'rgba(17,31,58,0.6)',
      borderRadius: '16px',
      height: '340px',
      border: '1px solid rgba(255,255,255,0.07)',
      background: 'linear-gradient(90deg, rgba(17,31,58,0.6) 25%, rgba(23,40,72,0.4) 50%, rgba(17,31,58,0.6) 75%)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 1.5s infinite',
    }} />
  );
}

// Inspiración para estado vacío
const INSPIRACION = [
  { emoji: '🏖️', titulo: 'Playas Ocultas', desc: 'Registra esa arena blanca y el sonido del mar.' },
  { emoji: '⛰️', titulo: 'Rutas de Montaña', desc: 'Inmortaliza el esfuerzo de llegar a la cima.' },
  { emoji: '🏛️', titulo: 'Ciudades Históricas', desc: 'Guarda los secretos de las calles antiguas.' },
];

export default function ListaViajes({ terminoBusqueda = '' }: { terminoBusqueda?: string }) {
  const navigate = useNavigate();

  const { data: viajes = [], isLoading, error, refetch } = useQuery<Viaje[]>({
    queryKey: ['misViajes'],
    queryFn: async () => {
      const resp = await clienteAxios.get<Viaje[]>('/viajes');
      return resp.data;
    },
  });

  const manejarEliminacion = async (id: string) => {
    await clienteAxios.delete(`/viajes/${id}`);
    await refetch();
  };

  const viajesFiltrados = useMemo(() => {
    if (!terminoBusqueda.trim()) return viajes;
    const q = terminoBusqueda.toLowerCase();
    return viajes.filter((v) => {
      const titulo = v.titulo ?? v.title ?? v.destination ?? v.destino ?? '';
      const ubicacion = v.ubicacion ?? v.destination ?? v.destino ?? '';
      return titulo.toLowerCase().includes(q) || ubicacion.toLowerCase().includes(q);
    });
  }, [viajes, terminoBusqueda]);

  // ── Loading ──
  if (isLoading) {
    return (
      <>
        <style>{`@keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          <TarjetaSkeleton /> <TarjetaSkeleton /> <TarjetaSkeleton />
        </div>
      </>
    );
  }

  // ── Error ──
  if (error) {
    return (
      <div style={{
        background: 'rgba(239,68,68,0.1)',
        border: '1px solid rgba(239,68,68,0.3)',
        borderRadius: '12px',
        padding: '24px',
        textAlign: 'center',
        color: '#fca5a5',
        fontWeight: 500,
      }}>
        ⚠️ Error al conectar con la torre de control. Verifica tu conexión.
      </div>
    );
  }

  // ── Vacío (sin viajes registrados aún) ──
  if (viajes.length === 0) {
    return (
      <div style={{
        background: 'rgba(11,20,38,0.6)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '20px',
        padding: '60px 40px',
        textAlign: 'center',
        animation: 'fadeInUp 0.4s ease',
      }}>
        <style>{`@keyframes fadeInUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }`}</style>

        <h2 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: '1.8rem', color: '#f0f6ff', marginBottom: '12px',
        }}>
          Tu pasaporte está listo, tu diario está en blanco ✈️
        </h2>
        <p style={{ color: '#64748b', fontSize: '1rem', marginBottom: '40px' }}>
          Toda gran historia comienza con un primer paso. Aquí tienes un poco de inspiración:
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '40px' }}>
          {INSPIRACION.map((item) => (
            <div key={item.titulo} style={{
              background: 'rgba(17,31,58,0.8)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '14px',
              padding: '28px 20px',
              transition: 'border-color 0.2s, transform 0.2s',
              cursor: 'default',
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{item.emoji}</div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#f0f6ff', fontSize: '1rem', marginBottom: '8px' }}>
                {item.titulo}
              </h3>
              <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: '1.5' }}>{item.desc}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate('/nuevo')}
          style={{
            padding: '16px 36px',
            background: 'linear-gradient(135deg, #06b6d4, #14b8a6)',
            color: '#fff',
            border: 'none',
            borderRadius: '12px',
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: '1rem',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(6,182,212,0.35)',
            transition: 'transform 0.15s, box-shadow 0.15s',
          }}
        >
          🧳 Registrar mi Primera Aventura
        </button>
      </div>
    );
  }

  // ── Sin resultados de búsqueda ──
  if (viajesFiltrados.length === 0) {
    return (
      <div style={{
        background: 'rgba(17,31,58,0.6)',
        border: '1px dashed rgba(255,255,255,0.12)',
        borderRadius: '16px',
        padding: '60px 20px',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '3.5rem', marginBottom: '12px' }}>🔍</div>
        <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#f0f6ff', fontSize: '1.3rem', marginBottom: '8px' }}>
          No encontramos aventuras
        </h3>
        <p style={{ color: '#64748b' }}>Intenta buscar con otra palabra o registra un nuevo destino.</p>
      </div>
    );
  }

  // ── Lista con viajes ──
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
      {viajesFiltrados.map((viaje) => (
        <TarjetaViaje key={viaje._id} viaje={viaje} onDelete={manejarEliminacion} />
      ))}
    </div>
  );
}
