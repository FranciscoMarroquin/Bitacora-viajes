import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/useAuth';
import client from '../api/axiosClient';

interface AdminViaje {
  _id: string;
  destination?: string;
  description?: string;
  date?: string;
  createdAt?: string;
  author?: { name?: string; email?: string };
}

const fetchTodosLosViajes = async (): Promise<AdminViaje[]> => {
  const { data } = await client.get<AdminViaje[]>('/viajes');
  return data;
};

export default function VistaAdmin() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: viajes = [], isLoading, error } = useQuery({
    queryKey: ['adminViajes'],
    queryFn: fetchTodosLosViajes,
    enabled: user?.role === 'admin',
  });

  const eliminarMutation = useMutation({
    mutationFn: (id: string) => client.delete(`/viajes/${id}`),
    onSuccess: () => {
      toast.success('Bitácora eliminada del sistema.');
      queryClient.invalidateQueries({ queryKey: ['adminViajes'] });
    },
    onError: () => toast.error('Error al eliminar la bitácora.'),
  });

  if (user?.role !== 'admin') return <Navigate to="/" replace />;

  const handleEliminar = (id: string, destino: string) => {
    if (!window.confirm(`¿Eliminar "${destino}"? Esta acción no se puede deshacer.`)) return;
    eliminarMutation.mutate(id);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: '2rem', color: '#f0f6ff', margin: 0,
          display: 'flex', alignItems: 'center', gap: '12px',
        }}>
          👑 Panel de Control Administrativo
        </h1>
        <p style={{ color: '#64748b', margin: '6px 0 0', fontSize: '0.95rem' }}>
          Vista global de moderación del sistema.
        </p>
      </div>

      {/* Stats cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '32px' }}>
        <div style={{
          background: 'rgba(17,31,58,0.8)',
          borderRadius: '16px',
          padding: '28px 32px',
          border: '1px solid rgba(255,255,255,0.08)',
          borderLeft: '4px solid #06b6d4',
        }}>
          <div style={{ color: '#22d3ee', fontSize: '0.88rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
            Total Usuarios
          </div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2.8rem', color: '#f0f6ff' }}>
            —
          </div>
        </div>
        <div style={{
          background: 'rgba(17,31,58,0.8)',
          borderRadius: '16px',
          padding: '28px 32px',
          border: '1px solid rgba(255,255,255,0.08)',
          borderLeft: '4px solid #14b8a6',
        }}>
          <div style={{ color: '#2dd4bf', fontSize: '0.88rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
            Bitácoras Globales
          </div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2.8rem', color: '#f0f6ff' }}>
            {isLoading ? '...' : viajes.length}
          </div>
        </div>
      </div>

      {/* Tabla de moderación */}
      <div style={{
        background: 'rgba(11,20,38,0.8)',
        borderRadius: '16px',
        border: '1px solid rgba(255,255,255,0.08)',
        overflow: 'hidden',
      }}>
        <div style={{ padding: '24px 28px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <h2 style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 700,
            fontSize: '1.1rem', color: '#f0f6ff', margin: 0,
          }}>
            Moderación Reciente
          </h2>
        </div>

        {isLoading && (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
            Cargando bitácoras globales...
          </div>
        )}

        {error && (
          <div style={{ padding: '40px', textAlign: 'center', color: '#f87171' }}>
            ⚠️ Falla de comunicación con el servidor.
          </div>
        )}

        {!isLoading && !error && viajes.length === 0 && (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
            No hay bitácoras registradas en el sistema.
          </div>
        )}

        {!isLoading && !error && viajes.length > 0 && (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                {['Título', 'Autor', 'Fecha', 'Acciones'].map((col) => (
                  <th key={col} style={{
                    padding: '14px 28px',
                    textAlign: 'left',
                    color: '#475569',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {viajes.map((viaje, i) => (
                <tr
                  key={viaje._id}
                  style={{
                    borderBottom: i < viajes.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                    transition: 'background 0.15s',
                  }}
                >
                  <td style={{ padding: '16px 28px', color: '#f0f6ff', fontWeight: 500, fontSize: '0.93rem' }}>
                    {viaje.destination ?? 'Sin título'}
                  </td>
                  <td style={{ padding: '16px 28px', color: '#94a3b8', fontSize: '0.88rem' }}>
                    {viaje.author?.email ?? viaje.author?.name ?? 'Desconocido'}
                  </td>
                  <td style={{ padding: '16px 28px', color: '#64748b', fontSize: '0.88rem' }}>
                    {viaje.date
                      ? new Date(viaje.date).toLocaleDateString('es-MX', { year: 'numeric', month: '2-digit', day: '2-digit' })
                      : viaje.createdAt
                        ? new Date(viaje.createdAt).toLocaleDateString('es-MX')
                        : '—'
                    }
                  </td>
                  <td style={{ padding: '16px 28px' }}>
                    <button
                      onClick={() => handleEliminar(viaje._id, viaje.destination ?? 'este viaje')}
                      disabled={eliminarMutation.isPending}
                      style={{
                        padding: '7px 16px',
                        background: 'rgba(239,68,68,0.15)',
                        color: '#f87171',
                        border: '1px solid rgba(239,68,68,0.3)',
                        borderRadius: '8px',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.15s',
                      }}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
