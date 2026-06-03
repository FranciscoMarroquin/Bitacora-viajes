import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/useAuth';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();

  const navBg = isDark ? 'rgba(6, 11, 24, 0.92)' : 'rgba(255, 255, 255, 0.92)';
  const navBorder = isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)';
  const logoColor = isDark ? '#f0f6ff' : '#0f172a';
  const nameColor = isDark ? '#cbd5e1' : '#475569';

  const handleLogout = () => {
    logout();
    toast.info('✈️ Aterrizaje exitoso. ¡Hasta pronto!');
    navigate('/login');
  };

  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontFamily: 'DM Sans, sans-serif',
    fontWeight: 500,
    fontSize: '0.92rem',
    color: isActive ? '#22d3ee' : (isDark ? '#94a3b8' : '#475569'),
    background: isActive ? 'rgba(34,211,238,0.08)' : 'transparent',
    border: isActive ? '1px solid rgba(34,211,238,0.2)' : '1px solid transparent',
    transition: 'all 0.2s ease',
  });

  const inicial = (user?.name || user?.email || 'U').charAt(0).toUpperCase();
  const nombre = user?.name || user?.email || 'Explorador';
  const isAdmin = user?.role === 'admin';

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 28px',
      height: '64px',
      background: navBg,
      backdropFilter: 'blur(20px)',
      borderBottom: `1px solid ${navBorder}`,
      boxShadow: isDark ? '0 1px 20px rgba(0,0,0,0.4)' : '0 1px 12px rgba(0,0,0,0.08)',
      transition: 'background 0.3s, border-color 0.3s',
    }}>

      {/* ── LOGO ── */}
      <NavLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '1.5rem' }}>✈️</span>
        <span style={{
          fontFamily: 'Syne, sans-serif',
          fontWeight: 800,
          fontSize: '1.1rem',
          color: logoColor,
          letterSpacing: '-0.01em',
          transition: 'color 0.3s',
        }}>
          Diario En{' '}
          <span style={{ color: '#22d3ee' }}>Modo Avión</span>
        </span>
      </NavLink>

      {/* ── LINKS CENTRO ── */}
      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <NavLink to="/" end style={linkStyle}>
            🗺️ Mis Viajes
          </NavLink>
          <NavLink to="/nuevo" style={linkStyle}>
            + Registrar
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin" style={({ isActive }) => ({
              ...linkStyle({ isActive }),
              color: isActive ? '#f59e0b' : (isDark ? '#94a3b8' : '#475569'),
              background: isActive ? 'rgba(245,158,11,0.1)' : 'transparent',
              border: isActive ? '1px solid rgba(245,158,11,0.25)' : '1px solid transparent',
            })}>
              👑 Panel Admin
            </NavLink>
          )}
        </div>
      )}

      {/* ── ACCIONES DERECHA ── */}
      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>

          {/* Toggle modo oscuro/claro */}
          <button
            onClick={toggleTheme}
            title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            style={{
              background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
              fontSize: '1.1rem',
              cursor: 'pointer',
              padding: '6px 10px',
              borderRadius: '8px',
              transition: 'all 0.2s',
            }}
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          {/* Avatar + nombre */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '34px', height: '34px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #06b6d4, #14b8a6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: 700, fontSize: '0.9rem',
              fontFamily: 'Syne, sans-serif', flexShrink: 0,
            }}>
              {inicial}
            </div>
            <span style={{
              color: nameColor, fontSize: '0.88rem', fontWeight: 500,
              maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              transition: 'color 0.3s',
            }}>
              {isAdmin ? `👑 ${nombre}` : nombre}
            </span>
          </div>

          {/* Botón salir */}
          <button
            onClick={handleLogout}
            style={{
              padding: '8px 18px',
              background: '#ef4444',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: 600,
              fontSize: '0.88rem',
              cursor: 'pointer',
              transition: 'background 0.2s',
              boxShadow: '0 2px 8px rgba(239,68,68,0.3)',
            }}
          >
            Salir
          </button>
        </div>
      )}
    </nav>
  );
}
