import { useState } from 'react';
// Importamos la instancia global de Axios [cite: 680, 714]
import clienteAxios from '../api/axiosClient';

interface ViajeProps {
  viaje: {
    _id: string;
    titulo: string;
    descripcion: string;
    ubicacion: string;
    fechaVisita: string;
    imagenes?: { url: string }[];
  };
  // Propiedad obligatoria para avisarle a la lista que quite esta tarjeta de la pantalla [cite: 263]
  onEliminar: (id: string) => void;
}

export default function TarjetaViaje({ viaje, onEliminar }: ViajeProps) {
  const [eliminando, setEliminando] = useState(false);

  // Función asíncrona para eliminar el destino
  const handleDelete = async () => {
    const confirmar = window.confirm(`¿Estás seguro de eliminar "${viaje.titulo}" de tu bitácora?`);
    if (!confirmar) return;

    setEliminando(true);
    try {
      // Enviamos la petición DELETE a la API de Francisco/Cristian [cite: 737, 743]
      await clienteAxios.delete(`/viajes/${viaje._id}`);
      
      alert("✅ Destino eliminado correctamente.");
      onEliminar(viaje._id); // Le avisamos al componente padre que quite la tarjeta
    } catch (error: any) {
      alert("❌ Error al eliminar: " + error.message);
      setEliminando(false); // Solo apagamos el estado de carga si falló
    }
  };

  // Fallback de imagen [cite: 744]
  const imagenUrl = viaje.imagenes && viaje.imagenes.length > 0
    ? viaje.imagenes.url
    : 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=400&q=80';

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
      <img src={imagenUrl} alt={`Foto de ${viaje.titulo}`} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
      
      <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{ margin: '0 0 5px 0', color: '#0f172a' }}>{viaje.titulo}</h3>
        <p style={{ margin: '0 0 10px 0', color: '#0ea5e9', fontSize: '0.9rem', fontWeight: 'bold' }}>📍 {viaje.ubicacion}</p>
        <p style={{ margin: '0 0 15px 0', color: '#475569', lineHeight: '1.5', flexGrow: 1 }}>
          {viaje.descripcion.length > 100 ? viaje.descripcion.substring(0, 100) + '...' : viaje.descripcion}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
          <span style={{ fontSize: '0.85rem', color: '#64748b' }}>📅 {new Date(viaje.fechaVisita).toLocaleDateString()}</span>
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
            }}>
            {eliminando ? '⏳ Borrando...' : '🗑️ Eliminar'}
          </button>
        </div>
      </div>
    </div>
  );
}