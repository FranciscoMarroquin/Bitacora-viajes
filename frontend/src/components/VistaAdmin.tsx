import { useQuery } from '@tanstack/react-query';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

interface AdminViaje {
  _id: string;
  titulo: string;
  autorEmail: string;
  fechaVisita: string;
}

const fetchTodosLosViajes = async (): Promise<AdminViaje[]> => {
  return new Promise((resolve) => setTimeout(() => resolve([
    { _id: '1', titulo: 'Verano en Cancun', autorEmail: 'juan@viajes.com', fechaVisita: '2026-06-01' },
    { _id: '2', titulo: 'Explorando Madrid', autorEmail: 'cristian@viajes.com', fechaVisita: '2026-05-20' },
  ]), 1500));
};

export default function VistaAdmin() {
  const { user } = useAuth();

  const { data: viajesGlobales, isLoading, error } = useQuery({
    queryKey: ['adminViajes'],
    queryFn: fetchTodosLosViajes,
    enabled: user?.role === 'admin',
  });

  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return (
    <div style={{ padding: '30px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{
        background: 'var(--tarjeta-bg)', backdropFilter: 'blur(15px)',
        borderRadius: '24px', padding: '40px', boxShadow: 'var(--sombra)',
        border: '1px solid var(--border-color)', textAlign: 'center'
      }}>
        <h1 style={{ color: 'white', fontSize: '2.5rem', marginBottom: '10px', textShadow: '0 2px 5px rgba(0,0,0,0.5)' }}>
          👑 Torre de Control (Admin) 🛡️
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem', marginBottom: '30px', fontWeight: '500' }}>
          Área clasificada de la Bitácora de Viajes. Solo los administradores tienen autorización para moderar el sistema global.
        </p>

        {isLoading && <p style={{ color: '#0ea5e9', fontSize: '1.2rem', fontWeight: 'bold' }}>Conectando radares globales...</p>}
        {error && <p style={{ color: '#ef4444', fontSize: '1.2rem' }}>Falla de comunicación con el satélite.</p>}

        {!isLoading && !error && viajesGlobales && (
          <div style={{ display: 'grid', gap: '15px', gridTemplateColumns: '1fr', textAlign: 'left', marginTop: '30px' }}>
            {viajesGlobales.map((viaje) => (
              <div key={viaje._id} style={{
                padding: '20px', background: 'rgba(255,255,255,0.05)',
                borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)'
              }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#10b981', fontSize: '1.5rem' }}>✈️ {viaje.titulo}</h3>
                <p style={{ margin: '5px 0', color: 'var(--texto-secundario)' }}><strong>Pasajero:</strong> {viaje.autorEmail}</p>
                <p style={{ margin: '5px 0', color: 'var(--texto-secundario)' }}><strong>Fecha de vuelo:</strong> {viaje.fechaVisita}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
