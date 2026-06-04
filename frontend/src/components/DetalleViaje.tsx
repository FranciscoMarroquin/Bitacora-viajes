import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { travelService } from '../services/travelService';
import type { Viaje } from './TarjetaViaje';

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:5000/api';
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, '');

const FALLBACK = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1200&q=80';

const getImageUrl = (image?: string) => {
  if (!image) return FALLBACK;
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  return `${API_ORIGIN}${image.startsWith('/') ? image : `/${image}`}`;
};

export default function DetalleViaje() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isDark } = useTheme();

  const { data: viaje, isLoading, isError } = useQuery<Viaje>({
    queryKey: ['viaje', id],
    queryFn: () => travelService.getById(id!) as Promise<Viaje>,
    enabled: !!id,
    retry: 1,
  });

  const bg = isDark ? 'rgba(11,20,38,0.95)' : 'rgba(255,255,255,0.98)';
  const textPrimary = isDark ? '#f0f6ff' : '#0f172a';
  const textMuted = isDark ? '#64748b' : '#64748b';
  const textSecondary = isDark ? '#94a3b8' : '#475569';
  const border = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '80px', color: textMuted }}>
        <div style={{ fontSize: '2rem', marginBottom: '16px' }}>🌍</div>
        Cargando destino...
      </div>
    );
  }

  if (isError || !viaje) {
    return (
      <div style={{
        textAlign: 'center', padding: '60px',
        background: 'rgba(239,68,68,0.1)', borderRadius: '16px',
        border: '1px solid rgba(239,68,68,0.3)',
      }}>
        <p style={{ color: '#fca5a5', fontWeight: 600, marginBottom: '16px' }}>
          No se pudo cargar el destino.
        </p>
        <button onClick={() => navigate('/')} style={backBtnStyle}>
          Volver al inicio
        </button>
      </div>
    );
  }

  const titulo = viaje.destination ?? viaje.destino ?? viaje.titulo ?? 'Destino';
  const descripcion = viaje.description ?? viaje.descripcion ?? viaje.body ?? '';
  const fecha = viaje.date ?? viaje.fechaVisita ?? viaje.createdAt;
  const rawImage = viaje.image ?? viaje.imageUrl ?? viaje.imagenes?.[0]?.url;
  const imagenUrl = getImageUrl(rawImage);
  const autor = viaje.author?.name ?? viaje.author?.email;

  return (
    <div style={{ maxWidth: '860px', margin: '0 auto' }}>

      {/* Botón volver */}
      <button
        onClick={() => navigate(-1)}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          marginBottom: '28px', padding: '10px 20px',
          background: 'transparent',
          color: textSecondary,
          border: `1px solid ${border}`,
          borderRadius: '10px',
          fontFamily: 'DM Sans, sans-serif', fontWeight: 500,
          fontSize: '0.93rem', cursor: 'pointer',
          transition: 'all 0.2s',
        }}
      >
        ← Volver
      </button>

      {/* Card principal */}
      <div style={{
        background: bg,
        borderRadius: '24px',
        border: `1px solid ${border}`,
        boxShadow: isDark ? '0 24px 60px rgba(0,0,0,0.5)' : '0 8px 40px rgba(0,0,0,0.12)',
        overflow: 'hidden',
      }}>

        {/* Imagen hero */}
        <div style={{ position: 'relative', height: '420px', overflow: 'hidden' }}>
          <img
            src={imagenUrl}
            alt={titulo}
            onError={(e) => { (e.currentTarget as HTMLImageElement).src = FALLBACK; }}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, rgba(11,20,38,0.9) 0%, transparent 55%)',
          }} />

          {/* Título superpuesto en la imagen */}
          <div style={{ position: 'absolute', bottom: '28px', left: '36px', right: '36px' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px',
            }}>
              <span style={{ fontSize: '0.85rem' }}>📍</span>
              <span style={{ color: '#22d3ee', fontSize: '0.88rem', fontWeight: 600 }}>
                {titulo}
              </span>
            </div>
            <h1 style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 800,
              fontSize: '2.2rem', color: '#f0f6ff', margin: 0,
              lineHeight: 1.2, textShadow: '0 2px 8px rgba(0,0,0,0.6)',
            }}>
              {titulo}
            </h1>
          </div>
        </div>

        {/* Contenido */}
        <div style={{ padding: '36px' }}>

          {/* Meta info */}
          <div style={{
            display: 'flex', gap: '28px', flexWrap: 'wrap',
            marginBottom: '32px',
            paddingBottom: '24px',
            borderBottom: `1px solid ${border}`,
          }}>
            {fecha && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ color: textMuted, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
                  Fecha de visita
                </span>
                <span style={{ color: textPrimary, fontWeight: 600, fontSize: '1rem' }}>
                  📅 {new Date(fecha).toLocaleDateString('es-MX', { day: '2-digit', month: 'long', year: 'numeric' })}
                </span>
              </div>
            )}
            {autor && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ color: textMuted, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
                  Viajero
                </span>
                <span style={{ color: textPrimary, fontWeight: 600, fontSize: '1rem' }}>
                  ✈️ {autor}
                </span>
              </div>
            )}
          </div>

          {/* Descripción */}
          <div>
            <h2 style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 700,
              fontSize: '1.1rem', color: textPrimary,
              marginBottom: '16px',
            }}>
              📖 Diario de Viaje
            </h2>
            <p style={{
              color: textSecondary, fontSize: '1.05rem',
              lineHeight: '1.8', margin: 0,
              whiteSpace: 'pre-wrap',
            }}>
              {descripcion || 'Sin descripción registrada.'}
            </p>
          </div>

          {/* Acciones */}
          <div style={{
            display: 'flex', gap: '12px', marginTop: '36px',
            paddingTop: '24px',
            borderTop: `1px solid ${border}`,
          }}>
            <button
              onClick={() => navigate(`/editar/${viaje._id}`)}
              style={{
                padding: '12px 28px',
                background: isDark ? 'rgba(34,211,238,0.1)' : 'rgba(6,182,212,0.1)',
                color: '#22d3ee',
                border: '1px solid rgba(34,211,238,0.3)',
                borderRadius: '10px',
                fontFamily: 'DM Sans, sans-serif', fontWeight: 600,
                fontSize: '0.95rem', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              ✏️ Editar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const backBtnStyle = {
  padding: '10px 24px',
  background: 'rgba(239,68,68,0.2)',
  color: '#fca5a5',
  border: '1px solid rgba(239,68,68,0.4)',
  borderRadius: '8px', cursor: 'pointer',
  fontFamily: 'DM Sans, sans-serif',
} as const;
