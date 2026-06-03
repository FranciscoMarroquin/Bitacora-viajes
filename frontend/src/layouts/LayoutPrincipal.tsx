import type { ReactNode } from 'react';
import Navbar from '../components/Navbar';

export default function LayoutPrincipal({ children }: { children: ReactNode }) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(180deg, #060b18 0%, #0b1426 100%)',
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
