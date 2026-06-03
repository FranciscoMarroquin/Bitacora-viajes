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
}

interface ViajeProps {
  viaje: Viaje;
  onDelete?: (id: string) => Promise<void> | void;
  onEliminar?: (id: string) => Promise<void> | void;
}

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:5000/api';
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, '');

const fallbackImage =
  'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=400&q=80';

const getImageUrl = (image?: string) => {
  if (!image) return fallbackImage;

  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image;
  }

  return `${API_ORIGIN}${image.startsWith('/') ? image : `/${image}`}`;
};

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return 'Error desconocido';
};

export default function TarjetaViaje({ viaje, onDelete, onEliminar }: ViajeProps) {
  const [eliminando, setEliminando] = useState(false);

  const titulo = viaje.titulo ?? viaje.title ?? viaje.destination ?? viaje.destino ?? 'Viaje sin titulo';
  const ubicacion = viaje.ubicacion ?? viaje.destination ?? viaje.destino ?? 'Coordenadas desconocidas';
  const descripcion = viaje.descripcion ?? viaje.description ?? viaje.body ?? '';
  const fecha = viaje.fechaVisita ?? viaje.fechaVuelo ?? viaje.date ?? viaje.createdAt;
  const rawImage = viaje.image ?? viaje.imageUrl ?? viaje.imagenes?.[0]?.url ?? viaje.attachments?.[0]?.url;
  const imagenUrl = getImageUrl(rawImage);

  const handleDelete = async () => {
    const deleteHandler = onDelete ?? onEliminar;
    if (!deleteHandler) return;

    const confirmar = window.confirm(`¿Estás seguro de eliminar "${titulo}" de tu bitácora?`);
    if (!confirmar) return;

    setEliminando(true);
    try {
      await deleteHandler(viaje._id);
      toast.success('Destino eliminado de tu bitácora.');
    } catch (error) {
      toast.error(`No se pudo eliminar: ${getErrorMessage(error)}`);
      setEliminando(false);
    }
  };

  return (
    <div style={{
      border: '1px solid #e0e0e0',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      backgroundColor: '#fff',
      transition: 'transform 0.2s ease',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <img src={imagenUrl} alt={`Foto de ${titulo}`} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />

      <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{ margin: '0 0 5px 0', color: '#0f172a' }}>{titulo}</h3>
        <p style={{ margin: '0 0 10px 0', color: '#0ea5e9', fontSize: '0.9rem', fontWeight: 'bold' }}>
          {ubicacion}
        </p>
        <p style={{ margin: '0 0 15px 0', color: '#475569', lineHeight: '1.5', flexGrow: 1 }}>
          {descripcion.length > 100 ? `${descripcion.substring(0, 100)}...` : descripcion}
        </p>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
          <span style={{ fontSize: '0.85rem', color: '#64748b' }}>
            {fecha ? new Date(fecha).toLocaleDateString() : 'Sin fecha'}
          </span>
          <button
            onClick={handleDelete}
            disabled={eliminando}
            style={{
              padding: '6px 12px',
              backgroundColor: eliminando ? '#cbd5e1' : '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: eliminando ? 'not-allowed' : 'pointer',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              transition: 'background-color 0.2s ease'
            }}
          >
            {eliminando ? 'Borrando...' : 'Eliminar'}
          </button>
        </div>
      </div>
    </div>
  );
}
