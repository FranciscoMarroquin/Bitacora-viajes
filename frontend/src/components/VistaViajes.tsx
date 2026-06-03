import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

interface Viaje {
  _id: string; 
  titulo: string; 
  ubicacion: string; 
  fechaVisita: string;
  descripcion: string; 
  satisfaccion: number; 
  imagenUrl?: string;
}

const fetchViajes = async (): Promise<Viaje[]> => {
  // Simulamos que la base de datos de Juan Francisco aún está vacía (2 segundos de red)
  return new Promise((resolve) => setTimeout(() => resolve([]), 2000)); 
};

export default function VistaViajes() {
  const { data: viajes, isLoading, error, refetch } = useQuery({
    queryKey: ['viajes'], 
    queryFn: fetchViajes,
  });
  
  const navigate = useNavigate();

  // Variables de estilo adaptadas a tu Modo Oscuro/Claro global
  const glassCardStyle = {
    padding: '20px', borderRadius: '15px', border: '1px solid var(--border-color)',
    backgroundColor: 'var(--tarjeta-bg)', boxShadow: 'var(--sombra)',
    color: 'var(--texto-principal)', backdropFilter: 'blur(12px)', transition: 'all 0.4s ease'
  };

  const btnStyle = {
    padding: '10px 20px', background: 'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)',
    color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer',
    fontWeight: 'bold', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)', transition: 'transform 0.2s'
  };

  // ==========================================
  // ESTADO 1: CARGA (Skeletons) [cite: 744]
  // ==========================================
  if (isLoading) {
    return (
      <div style={{ padding: '30px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ color: 'var(--texto-principal)', marginBottom: '20px', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
          Cargando tu diario... ✈️
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
          {[1-3].map((i) => (
            <div key={i} style={{ ...glassCardStyle, animation: 'pulse 1.5s infinite' }}>
              <div style={{ width: '100%', height: '180px', background: 'var(--border-color)', borderRadius: '10px', marginBottom: '15px' }} />
              <div style={{ width: '80%', height: '24px', background: 'var(--border-color)', borderRadius: '4px', marginBottom: '10px' }} />
              <div style={{ width: '50%', height: '16px', background: 'var(--border-color)', borderRadius: '4px' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ==========================================
  // ESTADO 2: ERROR DE RED [cite: 744]
  // ==========================================
  if (error) {
    return (
      <div style={{ padding: '30px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ ...glassCardStyle, textAlign: 'center', maxWidth: '500px', margin: '40px auto', border: '1px solid #ef4444' }}>
          <h3 style={{ color: '#ef4444', marginBottom: '10px', fontSize: '1.5rem' }}>❌ Perdimos la brújula</h3>
          <p style={{ color: 'var(--texto-secundario)', marginBottom: '20px' }}>No pudimos conectar con la base de datos.</p>
          <button onClick={() => refetch()} style={btnStyle}>🔄 Reintentar conexión</button>
        </div>
      </div>
    );
  }

  // ==========================================
  // ESTADO 3: VACÍO (Empty State Inmersivo Corregido) [cite: 745]
  // ==========================================
  if (!viajes || viajes.length === 0) {
    // Solución arquitectónica: Array de objetos bien definido para separar icono y textos
    const sugerencias = [
      { icono: '🏖️', titulo: 'Playas Ocultas', desc: 'Registra esa arena blanca y el sonido del mar.' },
      { icono: '🏔️', titulo: 'Rutas de Montaña', desc: 'Inmortaliza el esfuerzo de llegar a la cima.' },
      { icono: '🏛️', titulo: 'Ciudades Históricas', desc: 'Guarda los secretos de las calles antiguas.' }
    ];

    return (
      <div style={{ padding: '30px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ maxWidth: '900px', margin: '40px auto', textAlign: 'center' }}>
          <div style={{ ...glassCardStyle, padding: '50px 30px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '15px', fontWeight: 900 }}>
              Tu pasaporte está listo, tu diario está en blanco ✈️
            </h2>
            <p style={{ color: 'var(--texto-secundario)', fontSize: '1.1rem', marginBottom: '40px' }}>
              Toda gran historia comienza con un primer paso. Aquí tienes un poco de inspiración:
            </p>

            {/* Cuadrícula interactiva de sugerencias corregida */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '25px', marginBottom: '40px' }}>
              {sugerencias.map((sug, i) => (
                <div 
                  key={i} 
                  onClick={() => navigate('/nuevo')} 
                  style={{ 
                    background: 'var(--input-bg)', padding: '25px 20px', 
                    borderRadius: '15px', border: '2px dashed var(--border-color)', 
                    cursor: 'pointer', transition: 'all 0.3s ease' 
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.borderColor = '#0ea5e9'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--border-color)'; }}
                >
                  <div style={{ fontSize: '3.5rem', marginBottom: '15px' }}>{sug.icono}</div>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '1.2rem', fontWeight: 800, color: 'var(--texto-principal)' }}>
                    {sug.titulo}
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--texto-secundario)', lineHeight: 1.5 }}>
                    {sug.desc}
                  </p>
                </div>
              ))}
            </div>

            <button 
              style={{ ...btnStyle, padding: '18px 40px', fontSize: '1.3rem', textTransform: 'uppercase', letterSpacing: '1px' }} 
              onClick={() => navigate('/nuevo')}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              🎒 Registrar mi primera aventura
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // ESTADO 4: ÉXITO (Lista de Viajes Renderizada)
  // ==========================================
  return (
    <div style={{ padding: '30px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
        <h1 style={{ color: 'var(--texto-principal)', textShadow: '0 2px 10px rgba(0,0,0,0.3)', fontWeight: '900', fontSize: '2.5rem' }}>
          ✈️ Diario En Modo Avión
        </h1>
        <button style={btnStyle} onClick={() => navigate('/nuevo')}>+ Nueva Aventura</button>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
        {viajes.map((viaje) => (
          <div key={viaje._id} style={glassCardStyle}>
            <div style={{ width: '100%', height: '180px', borderRadius: '10px', overflow: 'hidden', marginBottom: '15px', backgroundColor: 'var(--border-color)', position: 'relative' }}>
              {viaje.imagenUrl ? (
                <img src={viaje.imagenUrl} alt={viaje.titulo} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', fontSize: '3rem', opacity: 0.5 }}>📸</div>
              )}
              {/* Renderizado de Satisfacción */}
              <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.7)', padding: '4px 8px', borderRadius: '20px', fontWeight: 'bold', fontSize: '0.8rem', color: '#fcd34d' }}>
                {Array(viaje.satisfaccion).fill('★').join('')}
              </div>
            </div>
            <h3 style={{ color: 'var(--texto-principal)', margin: '0 0 5px 0', fontSize: '1.4rem' }}>{viaje.titulo}</h3>
            <p style={{ color: '#0ea5e9', fontSize: '0.9rem', fontWeight: 'bold', margin: '0 0 10px 0' }}>📍 {viaje.ubicacion} • 📅 {new Date(viaje.fechaVisita).toLocaleDateString()}</p>
            <p style={{ color: 'var(--texto-secundario)', fontSize: '0.95rem', lineHeight: '1.5' }}>{viaje.descripcion}</p>
            
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button style={{ flex: 1, padding: '8px', background: 'transparent', border: '1px solid #0ea5e9', color: '#0ea5e9', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s' }}>Editar</button>
              <button style={{ flex: 1, padding: '8px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', color: '#ef4444', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.3s' }}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}