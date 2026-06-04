import { useState } from 'react';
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
  image?: string;
  author?: { _id?: string; name?: string; email?: string };
}

interface AdminUsuario {
  _id: string;
  name?: string;
  email: string;
  role: 'user' | 'admin';
  createdAt?: string;
}

type Tab = 'viajes' | 'usuarios';

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:5000/api';
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, '');
const getImageUrl = (image?: string) => {
  if (!image) return null;
  if (image.startsWith('http')) return image;
  return `${API_ORIGIN}${image.startsWith('/') ? image : `/${image}`}`;
};

export default function VistaAdmin() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<Tab>('viajes');
  const isAdmin = user?.role === 'admin';

  const { data: viajes = [], isLoading: loadingViajes } = useQuery<AdminViaje[]>({
    queryKey: ['adminViajes'],
    queryFn: async () => {
      const { data } = await client.get<AdminViaje[]>('/admin/viajes');
      return data;
    },
    enabled: isAdmin,
  });

  const { data: usuarios = [], isLoading: loadingUsuarios } = useQuery<AdminUsuario[]>({
    queryKey: ['adminUsuarios'],
    queryFn: async () => {
      const { data } = await client.get<AdminUsuario[]>('/admin/usuarios');
      return data;
    },
    enabled: isAdmin,
  });

  const eliminarViajeMutation = useMutation({
    mutationFn: (id: string) => client.delete(`/admin/viajes/${id}`),
    onSuccess: () => {
      toast.success('Viaje eliminado del sistema.');
      queryClient.invalidateQueries({ queryKey: ['adminViajes'] });
    },
    onError: () => toast.error('Error al eliminar el viaje.'),
  });

  const cambiarRolMutation = useMutation({
    mutationFn: ({ id, role }: { id: string; role: 'user' | 'admin' }) =>
      client.patch(`/admin/usuarios/${id}/rol`, { role }),
    onSuccess: () => {
      toast.success('Rol actualizado.');
      queryClient.invalidateQueries({ queryKey: ['adminUsuarios'] });
    },
    onError: () => toast.error('Error al cambiar el rol.'),
  });

  if (!isAdmin) return <Navigate to="/" replace />;

  const handleEliminarViaje = (id: string, destino: string) => {
    if (!window.confirm(`¿Eliminar "${destino}"? Esta acción no se puede deshacer.`)) return;
    eliminarViajeMutation.mutate(id);
  };

  const handleToggleRol = (u: AdminUsuario) => {
    if (u._id === user?.id) {
      toast.warning('No puedes cambiar tu propio rol.');
      return;
    }
    const nuevoRol = u.role === 'admin' ? 'user' : 'admin';
    const accion = nuevoRol === 'admin' ? 'promover a admin' : 'quitar permisos de admin';
    if (!window.confirm(`¿Deseas ${accion} a ${u.email}?`)) return;
    cambiarRolMutation.mutate({ id: u._id, role: nuevoRol });
  };

  const tabStyle = (active: boolean) => ({
    padding: '10px 24px',
    background: active ? 'rgba(6,182,212,0.15)' : 'transparent',
    color: active ? '#22d3ee' : '#64748b',
    border: `1px solid ${active ? 'rgba(34,211,238,0.35)' : 'rgba(255,255,255,0.08)'}`,
    borderRadius: '10px',
    fontFamily: 'DM Sans, sans-serif',
    fontWeight: 600,
    fontSize: '0.9rem',
    cursor: 'pointer',
    transition: 'all 0.2s',
  } as const);

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: '2rem', color: '#f0f6ff', margin: '0 0 6px',
        }}>
          👑 Panel Administrativo
        </h1>
        <p style={{ color: '#64748b', margin: 0, fontSize: '0.95rem' }}>
          Control total del sistema · Logueado como <strong style={{ color: '#22d3ee' }}>{user?.email}</strong>
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>
        {[
          { label: 'Usuarios registrados', value: loadingUsuarios ? '...' : usuarios.length, color: '#06b6d4', icon: '👤' },
          { label: 'Bitácoras globales', value: loadingViajes ? '...' : viajes.length, color: '#14b8a6', icon: '🗺️' },
        ].map((s) => (
          <div key={s.label} style={{
            background: 'rgba(17,31,58,0.8)', borderRadius: '16px',
            padding: '24px 28px', border: '1px solid rgba(255,255,255,0.08)',
            borderLeft: `4px solid ${s.color}`,
          }}>
            <div style={{ color: s.color, fontSize: '0.82rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
              {s.icon} {s.label}
            </div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2.6rem', color: '#f0f6ff' }}>
              {s.value}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button style={tabStyle(tab === 'viajes')} onClick={() => setTab('viajes')}>
          🗺️ Todos los Viajes
        </button>
        <button style={tabStyle(tab === 'usuarios')} onClick={() => setTab('usuarios')}>
          👥 Gestión de Usuarios
        </button>
      </div>

      {/* ── TAB: Viajes ── */}
      {tab === 'viajes' && (
        <div style={{
          background: 'rgba(11,20,38,0.8)', borderRadius: '16px',
          border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden',
        }}>
          <div style={{ padding: '20px 28px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#f0f6ff', margin: 0 }}>
              Moderación de Bitácoras
            </h2>
          </div>

          {loadingViajes && <div style={centeredMsg}>Cargando viajes...</div>}
          {!loadingViajes && viajes.length === 0 && <div style={centeredMsg}>No hay viajes en el sistema.</div>}

          {!loadingViajes && viajes.length > 0 && (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                  {['Imagen', 'Destino', 'Autor', 'Fecha', 'Acciones'].map((col) => (
                    <th key={col} style={thStyle}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {viajes.map((v, i) => {
                  const imgUrl = getImageUrl(v.image);
                  return (
                    <tr key={v._id} style={{
                      borderBottom: i < viajes.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                    }}>
                      <td style={{ padding: '12px 20px' }}>
                        {imgUrl
                          ? <img src={imgUrl} alt="" style={{ width: '56px', height: '40px', objectFit: 'cover', borderRadius: '6px' }} />
                          : <div style={{ width: '56px', height: '40px', background: 'rgba(255,255,255,0.06)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569', fontSize: '1.2rem' }}>🏔️</div>
                        }
                      </td>
                      <td style={{ padding: '12px 20px', color: '#f0f6ff', fontWeight: 500, fontSize: '0.93rem' }}>
                        {v.destination ?? '—'}
                      </td>
                      <td style={{ padding: '12px 20px', color: '#94a3b8', fontSize: '0.88rem' }}>
                        {v.author?.name ?? v.author?.email ?? 'Desconocido'}
                      </td>
                      <td style={{ padding: '12px 20px', color: '#64748b', fontSize: '0.85rem' }}>
                        {v.date
                          ? new Date(v.date).toLocaleDateString('es-MX', { year: 'numeric', month: '2-digit', day: '2-digit' })
                          : '—'}
                      </td>
                      <td style={{ padding: '12px 20px' }}>
                        <button
                          onClick={() => handleEliminarViaje(v._id, v.destination ?? 'este viaje')}
                          disabled={eliminarViajeMutation.isPending}
                          style={btnDanger}
                        >
                          🗑 Eliminar
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* ── TAB: Usuarios ── */}
      {tab === 'usuarios' && (
        <div style={{
          background: 'rgba(11,20,38,0.8)', borderRadius: '16px',
          border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden',
        }}>
          <div style={{ padding: '20px 28px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#f0f6ff', margin: 0 }}>
              Gestión de Usuarios
            </h2>
          </div>

          {loadingUsuarios && <div style={centeredMsg}>Cargando usuarios...</div>}
          {!loadingUsuarios && usuarios.length === 0 && <div style={centeredMsg}>No hay usuarios registrados.</div>}

          {!loadingUsuarios && usuarios.length > 0 && (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                  {['Nombre', 'Email', 'Rol actual', 'Registrado', 'Permisos'].map((col) => (
                    <th key={col} style={thStyle}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {usuarios.map((u, i) => (
                  <tr key={u._id} style={{
                    borderBottom: i < usuarios.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                    background: u._id === user?.id ? 'rgba(34,211,238,0.04)' : 'transparent',
                  }}>
                    <td style={{ padding: '14px 20px', color: '#f0f6ff', fontWeight: 500, fontSize: '0.93rem' }}>
                      {u.name ?? '—'}
                      {u._id === user?.id && (
                        <span style={{ marginLeft: '8px', fontSize: '0.75rem', color: '#22d3ee', fontWeight: 600 }}>
                          (tú)
                        </span>
                      )}
                    </td>
                    <td style={{ padding: '14px 20px', color: '#94a3b8', fontSize: '0.88rem' }}>
                      {u.email}
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <span style={{
                        display: 'inline-block',
                        padding: '3px 12px',
                        borderRadius: '20px',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        background: u.role === 'admin' ? 'rgba(251,191,36,0.15)' : 'rgba(100,116,139,0.2)',
                        color: u.role === 'admin' ? '#fbbf24' : '#94a3b8',
                        border: u.role === 'admin' ? '1px solid rgba(251,191,36,0.3)' : '1px solid rgba(100,116,139,0.3)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                      }}>
                        {u.role === 'admin' ? '👑 Admin' : '👤 Usuario'}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', color: '#64748b', fontSize: '0.85rem' }}>
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString('es-MX') : '—'}
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <button
                        onClick={() => handleToggleRol(u)}
                        disabled={cambiarRolMutation.isPending || u._id === user?.id}
                        style={u.role === 'admin' ? btnWarning : btnSuccess}
                      >
                        {u.role === 'admin' ? '⬇ Quitar Admin' : '⬆ Hacer Admin'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

const thStyle = {
  padding: '12px 20px',
  textAlign: 'left' as const,
  color: '#475569',
  fontSize: '0.78rem',
  fontWeight: 600,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.05em',
};

const centeredMsg = {
  padding: '40px',
  textAlign: 'center' as const,
  color: '#64748b',
};

const btnBase = {
  padding: '6px 14px',
  borderRadius: '8px',
  fontSize: '0.82rem',
  fontWeight: 600,
  cursor: 'pointer',
  transition: 'all 0.15s',
  fontFamily: 'DM Sans, sans-serif',
  border: '1px solid',
} as const;

const btnDanger = {
  ...btnBase,
  background: 'rgba(239,68,68,0.15)',
  color: '#f87171',
  borderColor: 'rgba(239,68,68,0.3)',
};

const btnSuccess = {
  ...btnBase,
  background: 'rgba(34,197,94,0.12)',
  color: '#4ade80',
  borderColor: 'rgba(34,197,94,0.3)',
};

const btnWarning = {
  ...btnBase,
  background: 'rgba(251,191,36,0.12)',
  color: '#fbbf24',
  borderColor: 'rgba(251,191,36,0.3)',
};
