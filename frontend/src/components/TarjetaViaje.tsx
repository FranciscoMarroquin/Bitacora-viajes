import React from 'react';

// Definimos la estructura estricta de los datos (TypeScript) para evitar errores [cite: 706]
interface ViajeProps {
  viaje: {
    _id: string;
    titulo: string;
    descripcion: string;
    ubicacion: string;
    fechaVisita: string;
    imagenes?: { url: string }[];
  }
}

export default function TarjetaViaje({ viaje }: ViajeProps) {
  // Lógica para mostrar la imagen del viaje o una de respaldo si aún no suben foto [cite: 744]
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
      {/* Sección de la Imagen del Destino */}
      <img
        src={imagenUrl}
        alt={`Foto de ${viaje.titulo}`}
        style={{ width: '100%', height: '200px', objectFit: 'cover' }}
      />
      
      {/* Sección de la Información */}
      <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{ margin: '0 0 5px 0', color: '#2c3e50' }}>{viaje.titulo}</h3>
        <p style={{ margin: '0 0 10px 0', color: '#e67e22', fontSize: '0.9rem', fontWeight: 'bold' }}>
          📍 {viaje.ubicacion}
        </p>
        
        <p style={{ margin: '0 0 15px 0', color: '#555', lineHeight: '1.5', flexGrow: 1 }}>
          {viaje.descripcion.length > 100 ? viaje.descripcion.substring(0, 100) + '...' : viaje.descripcion}
        </p>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eee', paddingTop: '10px' }}>
          <span style={{ fontSize: '0.85rem', color: '#888' }}>
            📅 {new Date(viaje.fechaVisita).toLocaleDateString()}
          </span>
          <button style={{
            padding: '6px 12px',
            backgroundColor: '#ff4757', // Color rojo intuitivo para eliminar
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.8rem',
            fontWeight: 'bold'
          }}>
            🗑️ Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}