<<<<<<< HEAD
<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
=======
import React from 'react';
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
=======
import React, { useState, useEffect } from 'react';
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
  
  const [oscuro, setOscuro] = useState(() => localStorage.getItem('tema') === 'oscuro');

  useEffect(() => {
    if (oscuro) {
      document.documentElement.classList.add('modo-oscuro');
      localStorage.setItem('tema', 'oscuro');
    } else {
      document.documentElement.classList.remove('modo-oscuro');
      localStorage.setItem('tema', 'claro');
    }
  }, [oscuro]);
<<<<<<< HEAD

=======

  // Si no hay usuario, ocultamos el Navbar por completo para dejar brillar el Login a pantalla completa
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
=======

>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
  if (!usuario) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

<<<<<<< HEAD
<<<<<<< HEAD
  return (
    <nav style={{
      padding: '15px 40px', background: 'var(--nav-bg)',
      backdropFilter: 'blur(15px)', borderBottom: '1px solid var(--border-color)',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      boxShadow: 'var(--sombra)', position: 'sticky', top: 0, zIndex: 50,
      transition: 'all 0.4s ease'
    }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h2 style={{ margin: 0, color: '#0ea5e9', fontWeight: 900, fontSize: '1.5rem', textShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>✈️ Diario En Modo Avión</h2>
      </Link>
      
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/" style={{ textDecoration: 'none', color: 'var(--texto-principal)', fontWeight: 600, transition: 'color 0.3s' }}>🗺️ Mis Viajes</Link>
        <Link to="/nuevo" style={{ textDecoration: 'none', color: '#10b981', fontWeight: 600, transition: 'color 0.3s' }}>+ Registrar</Link>
        
        {/* Renderizado exclusivo de Administrador [cite: 690, 751] */}
        {usuario.rol === 'admin' && (
          <Link to="/admin" style={{ textDecoration: 'none', padding: '6px 12px', background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', color: 'white', borderRadius: '8px', fontWeight: 'bold', boxShadow: '0 2px 10px rgba(245, 158, 11, 0.3)' }}>
            👑 Panel Admin
          </Link>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', borderLeft: '2px solid var(--border-color)', paddingLeft: '15px' }}>
          <button onClick={() => setOscuro(!oscuro)} style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)', borderRadius: '50%', width: '40px', height: '40px', fontSize: '1.2rem', cursor: 'pointer', transition: 'all 0.3s ease', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Cambiar Tema">
            {oscuro ? '☀️' : '🌙'}
          </button>

          <span style={{ color: 'var(--texto-principal)', fontWeight: 'bold' }}>👤 {usuario.nombre}</span>
=======
   return (
=======
  return (
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
    <nav style={{
      padding: '15px 40px', background: 'var(--nav-bg)',
      backdropFilter: 'blur(15px)', borderBottom: '1px solid var(--border-color)',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      boxShadow: 'var(--sombra)', position: 'sticky', top: 0, zIndex: 50,
      transition: 'all 0.4s ease'
    }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h2 style={{ margin: 0, color: '#0ea5e9', fontWeight: 900, fontSize: '1.5rem', textShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>✈️ Diario En Modo Avión</h2>
      </Link>
      
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
<<<<<<< HEAD
        <Link to="/" style={{ textDecoration: 'none', color: '#334155', fontWeight: 600 }}>🗺️ Mis Viajes</Link>
        <Link to="/nuevo" style={{ textDecoration: 'none', color: '#10b981', fontWeight: 600 }}>+ Registrar Aventura</Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', borderLeft: '2px solid #e2e8f0', paddingLeft: '15px' }}>
          <span style={{ color: '#0f172a', fontWeight: 'bold' }}>👤 {usuario.nombre}</span>
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
=======
        <Link to="/" style={{ textDecoration: 'none', color: 'var(--texto-principal)', fontWeight: 600, transition: 'color 0.3s' }}>🗺️ Mis Viajes</Link>
        <Link to="/nuevo" style={{ textDecoration: 'none', color: '#10b981', fontWeight: 600, transition: 'color 0.3s' }}>+ Registrar</Link>
        
        {/* Renderizado exclusivo de Administrador [cite: 690, 751] */}
        {usuario.rol === 'admin' && (
          <Link to="/admin" style={{ textDecoration: 'none', padding: '6px 12px', background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', color: 'white', borderRadius: '8px', fontWeight: 'bold', boxShadow: '0 2px 10px rgba(245, 158, 11, 0.3)' }}>
            👑 Panel Admin
          </Link>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', borderLeft: '2px solid var(--border-color)', paddingLeft: '15px' }}>
          <button onClick={() => setOscuro(!oscuro)} style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)', borderRadius: '50%', width: '40px', height: '40px', fontSize: '1.2rem', cursor: 'pointer', transition: 'all 0.3s ease', display: 'flex', alignItems: 'center', justifyContent: 'center' }} title="Cambiar Tema">
            {oscuro ? '☀️' : '🌙'}
          </button>

          <span style={{ color: 'var(--texto-principal)', fontWeight: 'bold' }}>👤 {usuario.nombre}</span>
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
          <button onClick={handleLogout} style={{ padding: '8px 15px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Salir</button>
        </div>
      </div>
    </nav>
  );
<<<<<<< HEAD
<<<<<<< HEAD
}
=======
}
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
=======
}
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
