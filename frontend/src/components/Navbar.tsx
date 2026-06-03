import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
// Importamos el cerebro de la autenticación de Cristian [cite: 717]
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  // Extraemos el usuario actual y la función destructora de sesión (logout) [cite: 718, 742]
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Destruye el JWT del localStorage [cite: 685]
    toast.info("✈️ Aterrizaje exitoso. ¡Hasta pronto!");
    navigate('/login'); // Redirige al login de manera segura [cite: 398]
  };

  const btnStyle = {
    padding: '8px 16px', borderRadius: '8px', border: 'none', 
    fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s ease'
  };

  return (
    <nav style={{ 
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
      padding: '15px 30px', background: 'var(--tarjeta-bg)', 
      backdropFilter: 'blur(15px)', borderBottom: '1px solid var(--border-color)', 
      position: 'sticky', top: 0, zIndex: 100 
    }}>
      {/* Logotipo y enlace al inicio [cite: 396] */}
      <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0ea5e9', textDecoration: 'none' }}>
        Diario En Modo Avión ☁️
      </Link>

      {/* Renderizado condicional: Solo mostrar controles si el usuario está logueado [cite: 291] */}
      {usuario && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span style={{ color: 'var(--texto-principal)', fontWeight: 500 }}>
            Pasajero: <strong style={{color: '#0ea5e9'}}>{usuario.nombre || usuario.email}</strong>
          </span>
          
          <Link to="/viajes/nuevo" style={{ ...btnStyle, background: '#10b981', color: 'white', textDecoration: 'none' }}>
            + Nuevo Destino
          </Link>

          <button onClick={handleLogout} style={{ ...btnStyle, background: '#ef4444', color: 'white' }}>
            Desembarcar (Logout)
          </button>
        </div>
      )}
    </nav>
  );
}