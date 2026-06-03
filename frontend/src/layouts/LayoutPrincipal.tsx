import type { ReactNode } from 'react';
import Navbar from '../components/Navbar';
import { useTheme } from '../context/ThemeContext';

export default function LayoutPrincipal({ children }: { children: ReactNode }) {
  const { isDark } = useTheme();
  const bg = isDark
    ? 'linear-gradient(180deg, #060b18 0%, #0b1426 100%)'
    : 'linear-gradient(180deg, #eef2f7 0%, #e2e8f0 100%)';

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: bg,
      transition: 'background 0.3s',
    }}>
      <Navbar />

      <main style={{
        flex: 1,
        padding: '32px 28px',
        maxWidth: '1280px',
        width: '100%',
        margin: '0 auto',
        boxSizing: 'border-box',
      }}>
        {children}
      </main>
    </div>
  );
}
