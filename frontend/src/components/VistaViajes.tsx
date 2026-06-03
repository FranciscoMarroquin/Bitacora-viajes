// FUSIÓN: Usamos la bóveda de estado de tu compañero para el Nivel Excelente [cite: 744]
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import clienteAxios from '../api/axiosClient';

// Importamos TU componente de tarjeta exacto [cite: 235]
import TarjetaViaje, { type Viaje } from '../components/TarjetaViaje';

export default function ListaViajes() {
  // 1. Extraemos los estados fundamentales desde React Query en lugar de useState [cite: 721, 744]
  const { data: viajes = [], isLoading: cargando, error, refetch } = useQuery<Viaje[]>({
    queryKey: ['misViajes'],
    queryFn: async () => {
      const respuesta = await clienteAxios.get<Viaje[]>('/viajes');
      return respuesta.data;
    }
  });

  // 2. Lógica para el botón de tu tarjeta "🗑️ Eliminar" [cite: 727, 735]
  const eliminarViaje = async (id: string) => {
    if (window.confirm('¿Estás seguro de eliminar este recuerdo de tu bitácora? 🗑️')) {
      try {
        await clienteAxios.delete(`/viajes/${id}`);
        refetch(); // React Query actualiza la lista mágicamente sin recargar la página
      } catch (err) {
        console.error('Error al eliminar:', err);
      }
    }
  };

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* CABECERA GLASSMORPHISM INMERSIVA [cite: 411] */}
      <div style={{ 
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', 
        background: 'var(--tarjeta-bg)', backdropFilter: 'blur(15px)', WebkitBackdropFilter: 'blur(15px)',
        padding: '25px', borderRadius: '20px', border: '1px solid var(--border-color)', boxShadow: 'var(--sombra)' 
      }}>
        <div>
          <h1 style={{ color: 'var(--texto-principal)', fontSize: '2.5rem', margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
            Mis Destinos 🌍
          </h1>
          <p style={{ color: 'var(--texto-secundario)', fontSize: '1.2rem', margin: '5px 0 0 0' }}>
            Tu historial de vuelo completo.
          </p>
        </div>
        <Link to="/nuevo" style={{ 
          background: '#0ea5e9', color: 'white', padding: '15px 30px', 
          borderRadius: '12px', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem',
          boxShadow: '0 4px 15px rgba(14, 165, 233, 0.4)', transition: 'transform 0.2s ease' 
        }}>
          + Sellar Pasaporte
        </Link>
      </div>

      {/* RENDERIZADO CONDICIONAL DE GOYTIA (Feedback Visual) [cite: 291, 744] */}
      
      {/* Estado 1: Cargando */}
      {cargando && (
        <div style={{ 
          textAlign: 'center', padding: '40px', color: 'var(--texto-principal)', 
          fontWeight: 'bold', fontSize: '1.5rem', background: 'var(--tarjeta-bg)', 
          backdropFilter: 'blur(10px)', borderRadius: '16px', border: '1px solid var(--border-color)' 
        }}>
          ⏳ Desempolvando tu bitácora...
        </div>
      )}

      {/* Estado 2: Error de red o servidor */}
      {error && (
        <div style={{ 
          backgroundColor: 'rgba(220, 38, 38, 0.15)', color: '#fca5a5', padding: '30px', 
          borderRadius: '16px', textAlign: 'center', border: '1px solid rgba(220, 38, 38, 0.4)', fontSize: '1.2rem' 
        }}>
          ❌ {error instanceof Error ? error.message : 'Error al conectar con la torre de control'}
        </div>
      )}

      {/* Estado 3: Vacío (Sin viajes) [cite: 744] */}
      {!cargando && !error && (!viajes || viajes.length === 0) && (
        <div style={{ 
          textAlign: 'center', padding: '60px', color: 'var(--texto-secundario)', 
          border: '2px dashed var(--border-color)', borderRadius: '20px', 
          background: 'rgba(0,0,0,0.1)', backdropFilter: 'blur(5px)' 
        }}>
          <h2 style={{ color: 'var(--texto-principal)', fontSize: '2rem' }}>Tu bitácora está vacía ✈️</h2>
          <p style={{ fontSize: '1.2rem' }}>Aún no tienes destinos registrados. ¡Anímate a crear el primero arriba a la derecha!</p>
        </div>
      )}

      {/* Estado 4: Éxito absoluto (Mapeo de tu TarjetaViaje) [cite: 294] */}
      {!cargando && !error && viajes?.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
          {viajes.map((viaje) => (
            <TarjetaViaje 
              key={viaje._id} 
              viaje={viaje} 
              onDelete={eliminarViaje} // Inyectamos la función CRUD a tu tarjeta [cite: 263]
            />
          ))}
        </div>
      )}

    </div>
  );
}
