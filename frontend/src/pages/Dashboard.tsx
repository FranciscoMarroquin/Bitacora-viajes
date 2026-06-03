import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import client from '../api/axiosClient';

// Importamos TU componente de diseño [cite: 235]
import TarjetaViaje, { type Viaje } from '../components/TarjetaViaje';

const getApiMessage = (error: unknown) => {
  if (typeof error === 'object' && error && 'response' in error) {
    const response = (error as { response?: { data?: { message?: string } } }).response;
    return response?.data?.message;
  }

  if (error instanceof Error) return error.message;
  return undefined;
};

export default function VistaViajes() {
  // Motor de estado y red (Core Mínimo #8) [cite: 735, 744]
  const { data: viajes, isLoading, error, refetch } = useQuery<Viaje[]>({
    queryKey: ['misViajes'],
    queryFn: async () => {
      const respuesta = await client.get<Viaje[]>('/viajes'); 
      return respuesta.data;
    }
  });

  // Lógica de Eliminación (Delete del CRUD) conectada a Axios [cite: 735]
  const eliminarViaje = async (id: string) => {
    if (window.confirm('¿Estás seguro de eliminar este recuerdo de tu bitácora? 🗑️')) {
      try {
        await client.delete(`/viajes/${id}`);
        toast.success('Recuerdo eliminado de los radares.');
        refetch(); // Recarga la lista automáticamente
      } catch (error) {
        toast.error(getApiMessage(error) || 'Error al eliminar la bitácora.');
      }
    }
  };

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* Encabezado del Dashboard */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ color: 'white', fontSize: '2.5rem', margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>Mis Destinos 🌍</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem', marginTop: '5px' }}>Tu historial de vuelo completo.</p>
        </div>
        <Link to="/nuevo" style={{ 
          background: '#10b981', color: 'white', padding: '12px 24px', 
          borderRadius: '12px', textDecoration: 'none', fontWeight: 'bold', 
          boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)', transition: 'all 0.3s'
        }}>
          + Sellar Pasaporte (Nuevo)
        </Link>
      </div>

      {/* Manejo de Estados de Carga/Error [cite: 744] */}
      {isLoading && <div style={{ textAlign: 'center', color: '#38bdf8', fontSize: '1.5rem', padding: '50px' }}>Conectando con la Torre de Control... ⏳</div>}
      {error && <div style={{ textAlign: 'center', color: '#fca5a5', fontSize: '1.5rem', padding: '50px' }}>❌ Señal perdida con el servidor.</div>}

      {/* Grid de Tarjetas */}
      {!isLoading && !error && viajes?.length === 0 && (
        <div style={{ textAlign: 'center', padding: '50px', background: 'var(--tarjeta-bg)', backdropFilter: 'blur(10px)', borderRadius: '20px', border: '1px solid var(--border-color)' }}>
          <h2 style={{ color: 'white' }}>Tu bitácora está vacía ✈️</h2>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' }}>
        {/* Renderizado Dinámico de TU diseño [cite: 294] */}
        {viajes?.map((viaje) => (
          <TarjetaViaje 
            key={viaje._id} 
            // Mapeamos los datos del backend a tu interfaz estricta
            viaje={{
              _id: viaje._id,
              titulo: viaje.titulo || viaje.title,
              descripcion: viaje.descripcion || viaje.body || '',
              ubicacion: viaje.ubicacion || viaje.destino || 'Coordenadas desconocidas',
              fechaVisita: viaje.fechaVisita || viaje.fechaVuelo || viaje.createdAt,
              imagenes: viaje.imagenes || viaje.attachments || []
            }}
            onDelete={eliminarViaje} 
          />
        ))}
      </div>
    </div>
  );
}
