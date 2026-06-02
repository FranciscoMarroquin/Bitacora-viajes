import React from 'react';
import { useQuery } from '@tanstack/react-query';
<<<<<<< HEAD
<<<<<<< HEAD
import { useNavigate } from 'react-router-dom';

interface Viaje {
  _id: string; 
  titulo: string; 
  ubicacion: string; 
  fechaVisita: string;
  descripcion: string; 
  satisfaccion: number; 
=======
import { useNavigate } from 'react-router-dom'; // 1. Importamos el hook mágico de React Router [cite: 390]
// import clienteAxios from '../api/axiosClient'; 
=======
import { useNavigate } from 'react-router-dom';
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)

interface Viaje {
  _id: string; 
  titulo: string; 
  ubicacion: string; 
  fechaVisita: string;
<<<<<<< HEAD
  descripcion: string;
  satisfaccion: number;
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
=======
  descripcion: string; 
  satisfaccion: number; 
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
  imagenUrl?: string;
}

const fetchViajes = async (): Promise<Viaje[]> => {
<<<<<<< HEAD
<<<<<<< HEAD
  // Simulamos que la base de datos de Juan Francisco aún está vacía (2 segundos de red)
=======
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
=======
  // Simulamos que la base de datos de Juan Francisco aún está vacía (2 segundos de red)
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
  return new Promise((resolve) => setTimeout(() => resolve([]), 2000)); 
};

export default function VistaViajes() {
  const { data: viajes, isLoading, error, refetch } = useQuery({
<<<<<<< HEAD
<<<<<<< HEAD
    queryKey: ['viajes'], 
    queryFn: fetchViajes,
  });
  
  const navigate = useNavigate();

  // Variables de estilo adaptadas a tu Modo Oscuro/Claro global
  const glassCardStyle = {
    padding: '20px', borderRadius: '15px', border: '1px solid var(--border-color)',
    backgroundColor: 'var(--tarjeta-bg)', boxShadow: 'var(--sombra)',
    color: 'var(--texto-principal)', backdropFilter: 'blur(12px)', transition: 'all 0.4s ease'
=======
    queryKey: ['viajes'],
=======
    queryKey: ['viajes'], 
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
    queryFn: fetchViajes,
  });
  
  const navigate = useNavigate();

  // Variables de estilo adaptadas a tu Modo Oscuro/Claro global
  const glassCardStyle = {
<<<<<<< HEAD
    padding: '20px', borderRadius: '15px',
    border: '1px solid rgba(255, 255, 255, 0.5)',
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    boxShadow: '0 8px 32px rgba(31, 38, 135, 0.15)',
    backdropFilter: 'blur(12px)', transition: 'all 0.3s ease'
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
=======
    padding: '20px', borderRadius: '15px', border: '1px solid var(--border-color)',
    backgroundColor: 'var(--tarjeta-bg)', boxShadow: 'var(--sombra)',
    color: 'var(--texto-principal)', backdropFilter: 'blur(12px)', transition: 'all 0.4s ease'
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
  };

  const btnStyle = {
    padding: '10px 20px', background: 'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)',
    color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer',
    fontWeight: 'bold', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)', transition: 'transform 0.2s'
  };

<<<<<<< HEAD
<<<<<<< HEAD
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
=======
  const containerStyle = {
    backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop')",
    backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed',
    minHeight: '100vh', width: '100%', padding: '30px 20px'
  };

=======
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
  // ==========================================
  // ESTADO 1: CARGA (Skeletons) [cite: 744]
  // ==========================================
  if (isLoading) {
    return (
<<<<<<< HEAD
      <div style={containerStyle}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ color: '#fff', marginBottom: '20px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>Cargando tu diario... ✈️</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
            {[1-3].map((i) => (
              <div key={i} style={{ ...glassCardStyle, animation: 'pulse 1.5s infinite', opacity: 0.8 }}>
                <div style={{ width: '100%', height: '180px', background: 'rgba(148, 163, 184, 0.4)', borderRadius: '10px', marginBottom: '15px' }} />
                <div style={{ width: '80%', height: '24px', background: 'rgba(148, 163, 184, 0.4)', borderRadius: '4px', marginBottom: '10px' }} />
                <div style={{ width: '50%', height: '16px', background: 'rgba(148, 163, 184, 0.4)', borderRadius: '4px' }} />
              </div>
            ))}
          </div>
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
=======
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
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
        </div>
      </div>
    );
  }

  // ==========================================
<<<<<<< HEAD
<<<<<<< HEAD
  // ESTADO 2: ERROR DE RED [cite: 744]
  // ==========================================
  if (error) {
    return (
      <div style={{ padding: '30px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ ...glassCardStyle, textAlign: 'center', maxWidth: '500px', margin: '40px auto', border: '1px solid #ef4444' }}>
          <h3 style={{ color: '#ef4444', marginBottom: '10px', fontSize: '1.5rem' }}>❌ Perdimos la brújula</h3>
          <p style={{ color: 'var(--texto-secundario)', marginBottom: '20px' }}>No pudimos conectar con la base de datos.</p>
          <button onClick={() => refetch()} style={btnStyle}>🔄 Reintentar conexión</button>
=======
  // ESTADO 2: ERROR
  // ==========================================
  if (error) {
    return (
      <div style={containerStyle}>
        <div style={{ ...glassCardStyle, textAlign: 'center', margin: '40px auto', maxWidth: '500px', backgroundColor: 'rgba(254, 226, 226, 0.95)', border: '1px solid #f87171' }}>
          <h3 style={{ color: '#b91c1c', fontSize: '1.5rem', marginBottom: '10px' }}>❌ Perdimos la brújula</h3>
          <p style={{ color: '#991b1b', marginBottom: '20px' }}>{(error as Error).message || 'No pudimos cargar tu diario.'}</p>
          <button onClick={() => refetch()} style={{ ...btnStyle, background: '#ef4444', boxShadow: 'none' }}>
            🔄 Reintentar conexión
          </button>
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
=======
  // ESTADO 2: ERROR DE RED [cite: 744]
  // ==========================================
  if (error) {
    return (
      <div style={{ padding: '30px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ ...glassCardStyle, textAlign: 'center', maxWidth: '500px', margin: '40px auto', border: '1px solid #ef4444' }}>
          <h3 style={{ color: '#ef4444', marginBottom: '10px', fontSize: '1.5rem' }}>❌ Perdimos la brújula</h3>
          <p style={{ color: 'var(--texto-secundario)', marginBottom: '20px' }}>No pudimos conectar con la base de datos.</p>
          <button onClick={() => refetch()} style={btnStyle}>🔄 Reintentar conexión</button>
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
        </div>
      </div>
    );
  }

  // ==========================================
<<<<<<< HEAD
<<<<<<< HEAD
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
=======
  // ESTADO 3: VACÍO (Con navegación silenciosa SPA) [cite: 396]
=======
  // ESTADO 3: VACÍO (Empty State Inmersivo Corregido) [cite: 745]
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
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

<<<<<<< HEAD
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
              
              {/* Navegación con navigate('/nuevo') en lugar de window.location [cite: 399] */}
              <div 
                style={{ background: 'rgba(14, 165, 233, 0.1)', padding: '25px 15px', borderRadius: '15px', border: '2px dashed #0ea5e9', cursor: 'pointer', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.backgroundColor = 'rgba(14, 165, 233, 0.2)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.backgroundColor = 'rgba(14, 165, 233, 0.1)'; }}
                onClick={() => navigate('/nuevo')} 
              >
                <div style={{ fontSize: '3.5rem', marginBottom: '10px' }}>🏖️</div>
                <h4 style={{ color: '#0ea5e9', margin: '0 0 5px 0', fontSize: '1.2rem', fontWeight: 800 }}>Playas Ocultas</h4>
                <p style={{ fontSize: '0.9rem', color: '#334155', margin: 0 }}>Registra esa arena blanca.</p>
              </div>

              <div 
                style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '25px 15px', borderRadius: '15px', border: '2px dashed #10b981', cursor: 'pointer', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.backgroundColor = 'rgba(16, 185, 129, 0.2)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.backgroundColor = 'rgba(16, 185, 129, 0.1)'; }}
                onClick={() => navigate('/nuevo')}
              >
                <div style={{ fontSize: '3.5rem', marginBottom: '10px' }}>🏔️</div>
                <h4 style={{ color: '#10b981', margin: '0 0 5px 0', fontSize: '1.2rem', fontWeight: 800 }}>Rutas de Montaña</h4>
                <p style={{ fontSize: '0.9rem', color: '#334155', margin: 0 }}>Inmortaliza la cima.</p>
              </div>

              <div 
                style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '25px 15px', borderRadius: '15px', border: '2px dashed #f59e0b', cursor: 'pointer', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.backgroundColor = 'rgba(245, 158, 11, 0.2)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.backgroundColor = 'rgba(245, 158, 11, 0.1)'; }}
                onClick={() => navigate('/nuevo')}
              >
                <div style={{ fontSize: '3.5rem', marginBottom: '10px' }}>🏛️</div>
                <h4 style={{ color: '#f59e0b', margin: '0 0 5px 0', fontSize: '1.2rem', fontWeight: 800 }}>Ciudades Históricas</h4>
                <p style={{ fontSize: '0.9rem', color: '#334155', margin: 0 }}>Guarda los secretos.</p>
              </div>
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
=======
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
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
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
<<<<<<< HEAD
<<<<<<< HEAD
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
=======
  // ESTADO 4: ÉXITO
=======
  // ESTADO 4: ÉXITO (Lista de Viajes Renderizada)
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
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
<<<<<<< HEAD
}
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
=======
}
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
