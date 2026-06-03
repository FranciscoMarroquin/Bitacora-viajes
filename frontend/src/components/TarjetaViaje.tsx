import { useState } from 'react';
import { toast } from 'react-toastify';

export interface Viaje {
  _id: string;
  titulo?: string;
  title?: string;
  destination?: string;
  destino?: string;
  descripcion?: string;
  description?: string;
  body?: string;
  ubicacion?: string;
  date?: string;
  fechaVisita?: string;
  fechaVuelo?: string;
  createdAt?: string;
  image?: string;
  imageUrl?: string;
  imagenes?: { url: string }[];
  attachments?: { url: string }[];
  author?: { name?: string; email?: string };
}

interface ViajeProps {
  viaje: Viaje;
  onDelete?: (id: string) => Promise<void> | void;
  onEliminar?: (id: string) => Promise<void> | void;
}

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:5000/api';
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, '');

const FALLBACK = 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=600&q=80';

const getImageUrl = (image?: string) => {
  if (!image) return FALLBACK;
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  return `${API_ORIGIN}${image.startsWith('/') ? image : `/${image}`}`;
};

export default function TarjetaViaje({ viaje, onDelete, onEliminar }: ViajeProps) {
  const [eliminando, setEliminando] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);

  const titulo    = viaje.titulo ?? viaje.title ?? viaje.destination ?? viaje.destino ?? 'Viaje sin título';
  const ubicacion = viaje.ubicacion ?? viaje.destination ?? viaje.destino ?? 'Ubicación desconocida';
  const descripcion = viaje.descripcion ?? viaje.description ?? viaje.body ?? '';
  const fecha     = viaje.fechaVisita ?? viaje.fechaVuelo ?? viaje.date ?? viaje.createdAt;
  const rawImage  = viaje.image ?? viaje.imageUrl ?? viaje.imagenes?.[0]?.url ?? viaje.attachments?.[0]?.url;
  const imagenUrl = imgError ? FALLBACK : getImageUrl(rawImage);
  const autor     = viaje.author?.name ?? viaje.author?.email;

  const handleDelete = async () => {
    const fn = onDelete ?? onEliminar;
    if (!fn) return;
    if (!window.confirm(`¿Eliminar "${titulo}" de tu bitácora?`)) return;
    setEliminando(true);
    try {
      await fn(viaje._id);
      toast.success('Destino eliminado de tu bitácora.');
    } catch {
      toast.error('No se pudo eliminar el destino.');
      setEliminando(false);
    }
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'rgba(17,31,58,0.85)',
        borderRadius: '16px',
        overflow: 'hidden',
        border: hovered ? '1px solid rgba(34,211,238,0.25)' : '1px solid rgba(255,255,255,0.08)',
        boxShadow: hovered ? '0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(34,211,238,0.1)' : '0 4px 16px rgba(0,0,0,0.3)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.25s ease',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
      }}
    >
      {/* Imagen */}
      <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
        <img
          src={imagenUrl}
          alt={`Foto de ${titulo}`}
          onError={() => setImgError(true)}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transition: 'transform 0.4s ease',
            transform: hovered ? 'scale(1.05)' : 'scale(1)',
          }}
        />
        {/* Overlay degradado */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(11,20,38,0.85) 0%, transparent 50%)',
        }} />
        {/* Ubicación sobre imagen */}
        <div style={{
          position: 'absolute', bottom: '12px', left: '14px',
          display: 'flex', alignItems: 'center', gap: '6px',
        }}>
          <span style={{ fontSize: '0.75rem' }}>📍</span>
          <span style={{
            color: '#22d3ee', fontSize: '0.82rem', fontWeight: 600,
            textShadow: '0 1px 4px rgba(0,0,0,0.8)',
          }}>
            {ubicacion}
          </span>
        </div>
      </div>

      {/* Contenido */}
      <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 700,
          fontSize: '1.05rem', color: '#f0f6ff',
          margin: '0 0 8px 0', lineHeight: 1.3,
        }}>
          {titulo}
        </h3>

        <p style={{
          color: '#64748b', fontSize: '0.88rem',
          lineHeight: '1.55', flex: 1, margin: '0 0 16px 0',
        }}>
          {descripcion.length > 110 ? `${descripcion.substring(0, 110)}...` : descripcion || 'Sin descripción.'}
        </p>

        {/* Footer */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '12px',
          gap: '12px',
        }}>
          <div>
            <div style={{ color: '#475569', fontSize: '0.78rem' }}>
              {fecha ? new Date(fecha).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}
            </div>
            {autor && (
              <div style={{ color: '#475569', fontSize: '0.75rem', marginTop: '2px' }}>
                Por {autor}
              </div>
            )}
          </div>

          <button
            onClick={handleDelete}
            disabled={eliminando}
            style={{
              padding: '6px 14px',
              background: eliminando ? '#1e3260' : 'rgba(239,68,68,0.15)',
              color: eliminando ? '#64748b' : '#f87171',
              border: '1px solid',
              borderColor: eliminando ? 'rgba(255,255,255,0.06)' : 'rgba(239,68,68,0.3)',
              borderRadius: '8px',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: eliminando ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              whiteSpace: 'nowrap',
            }}
          >
            {eliminando ? 'Borrando...' : '🗑 Eliminar'}
          </button>
        </div>
      </div>
    </div>
  );
}
