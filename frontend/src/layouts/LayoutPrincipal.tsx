import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// FUSIÓN DE SEGURIDAD: Conectamos tu UI con la bóveda de estado global [cite: 684, 742]
import { useAuth } from '../context/AuthContext'; // Ajusta la ruta según tu estructura real

export default function LayoutPrincipal({ children }: { children: React.ReactNode }) {
  const [modoOscuro, setModoOscuro] = useState(false);
  
  // Extraemos los datos reales del usuario y el motor de salida [cite: 742]
  const { usuario, logout } = useAuth(); 
  const navigate = useNavigate();

  // Imágenes de fondo dinámicas
  const fondoDia = "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80";
  const fondoNoche = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80";
  
  const estiloLink = ({ isActive }: { isActive: boolean }) => ({
    display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 20px',
    color: isActive ? '#ffffff' : (modoOscuro ? '#94a3b8' : '#cbd5e1'),
    backgroundColor: isActive ? 'rgba(56, 189, 248, 0.2)' : 'transparent',
    borderLeft: isActive ? '4px solid #38bdf8' : '4px solid transparent',
    textDecoration: 'none', fontWeight: isActive ? 'bold' : '500',
    transition: 'all 0.3s ease', borderRadius: isActive ? '0 8px 8px 0' : '0'
  });

  // Función crítica de la rúbrica: Cierre de sesión seguro [cite: 734]
  const manejarSalida = () => {
    logout();
    toast.info("Pasaporte cerrado. ¡Buen viaje!");
    navigate('/login', { replace: true });
  };

  // Cálculos dinámicos para la UI en base a la sesión
  const nombreMostrar = usuario?.nombre || usuario?.nombre || "Explorador";
  const inicial = nombreMostrar.charAt(0).toUpperCase();

  return (
    <>
      <style>{`
        .dashboard-container {
          display: flex; min-height: 100vh;
          background-image: url('${modoOscuro ? fondoNoche : fondoDia}');
          background-size: cover; background-position: center; background-attachment: fixed;
          transition: background-image 0.5s ease-in-out;
          font-family: "Inter", sans-serif;
        }
        .glass-sidebar {
          width: 260px;
          background: ${modoOscuro ? 'rgba(15, 23, 42, 0.85)' : 'rgba(15, 23, 42, 0.75)'};
          backdrop-filter: blur(16px);
          border-right: 1px solid rgba(255, 255, 255, 0.1);
          display: flex; flex-direction: column; z-index: 10;
        }
        .glass-content-area {
          flex: 1; display: flex; flex-direction: column; overflow: hidden;
          background: ${modoOscuro ? 'rgba(15, 23, 42, 0.4)' : 'rgba(248, 250, 252, 0.3)'};
          backdrop-filter: blur(4px);
        }
        .glass-topbar {
          background: ${modoOscuro ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.7)'};
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
          padding: 15px 30px; display: flex; justify-content: flex-end; align-items: center; z-index: 5;
        }
      `}</style>
      <div className="dashboard-container">
        
        {/* BARRA LATERAL */}
        <aside className="glass-sidebar">
          <div style={{ padding: '30px 20px', textAlign: 'center' }}>
            <h2 style={{ margin: 0, fontSize: '1.8rem', color: '#ffffff' }}>✈️ TravelLog</h2>
            <p style={{ margin: '5px 0 0 0', fontSize: '0.85rem', color: '#94a3b8' }}>Tu Bitácora Personal</p>
          </div>
          <nav style={{ flex: 1, padding: '20px 0' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <NavLink to="/" style={estiloLink}>🗺️ Mis Destinos</NavLink>
              <NavLink to="/nuevo" style={estiloLink}>➕ Nueva Aventura</NavLink>
              <NavLink to="/estadisticas" style={estiloLink}>📊 Métricas</NavLink>
            </div>
          </nav>
        </aside>

        {/* ÁREA DE CONTENIDO */}
        <div className="glass-content-area">
          <header className="glass-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              
              {/* Botón de Modo Oscuro [cite: 102, 751] */}
              <button 
                onClick={() => setModoOscuro(!modoOscuro)}
                style={{ background: 'transparent', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
                title="Alternar Modo Oscuro"
              >
                {modoOscuro ? '🌙' : '☀️'}
              </button>
              
              {/* Datos Dinámicos del Usuario desde AuthContext [cite: 742] */}
              <span style={{ fontWeight: '600', color: modoOscuro ? '#f8fafc' : '#0f172a' }}>
                ¡Hola, {nombreMostrar}!
              </span>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #0ea5e9, #10b981)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontWeight: 'bold' }}>
                {inicial}
              </div>

              {/* Botón de Salida (Requisito de Seguridad) */}
              <button 
                onClick={manejarSalida}
                style={{
                  padding: '8px 16px', background: 'rgba(239, 68, 68, 0.9)', color: 'white', 
                  border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)', transition: 'background 0.2s'
                }}>
                Salir
              </button>

            </div>
          </header>
          
          <main style={{ padding: '40px', flex: 1, overflowY: 'auto' }}>
            {children}
          </main>
        </div>
        
        <ToastContainer position="bottom-right" autoClose={3000} theme={modoOscuro ? 'dark' : 'colored'} />
      </div>
    </>
  );
}