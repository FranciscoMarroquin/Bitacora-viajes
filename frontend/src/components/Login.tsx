import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import client from '../api/axiosClient';
import { useAuth } from '../context/useAuth';

const authSchema = z.object({
  nombre: z.string().optional(),
  email: z.string().email('Formato de correo inválido'),
  password: z.string().min(6, 'La contraseña requiere mínimo 6 caracteres'),
});

type AuthFormData = z.infer<typeof authSchema>;

const getApiMessage = (error: unknown) => {
  if (typeof error === 'object' && error && 'response' in error) {
    const response = (error as { response?: { data?: { message?: string } } }).response;
    return response?.data?.message;
  }
  if (error instanceof Error) return error.message;
  return undefined;
};

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const { login } = useAuth();

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  const onSubmit = async (data: AuthFormData) => {
    try {
      if (isLogin) {
        const res = await client.post('/auth/login', { email: data.email, password: data.password });
        login(res.data);
        toast.success('Acceso autorizado. Cargando bitácora...');
        navigate('/');
      } else {
        await client.post('/auth/register', { name: data.nombre, email: data.email, password: data.password });
        toast.success('Pasaporte creado. ¡Ya puedes iniciar sesión!');
        setIsLogin(true);
        reset();
      }
    } catch (error) {
      toast.error(getApiMessage(error) || 'Error de comunicación con el servidor.');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'fixed',
      top: 0, left: 0,
      zIndex: 100,
      background: 'linear-gradient(135deg, #060b18 0%, #0b1426 50%, #0d1f3c 100%)',
    }}>
      {/* Foto de fondo con overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop')",
        backgroundSize: 'cover', backgroundPosition: 'center',
        opacity: 0.18,
      }} />

      {/* Gradiente radial decorativo */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 20% 50%, rgba(6,182,212,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(59,130,246,0.06) 0%, transparent 50%)',
        pointerEvents: 'none',
      }} />

      {/* Card principal */}
      <div style={{
        position: 'relative',
        display: 'flex',
        width: '900px',
        maxWidth: '95vw',
        minHeight: '560px',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06)',
      }}>

        {/* ── PANEL IZQUIERDO ── */}
        <div style={{
          flex: '0 0 45%',
          background: 'linear-gradient(160deg, #0e2144 0%, #061428 60%, #030d1f 100%)',
          padding: '48px 40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          borderRight: '1px solid rgba(255,255,255,0.07)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Glow decorativo */}
          <div style={{
            position: 'absolute', top: '-60px', left: '-60px',
            width: '300px', height: '300px',
            background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <div>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '36px' }}>
              <span style={{ fontSize: '2rem' }}>✈️</span>
              <div>
                <div style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 800,
                  fontSize: '1.3rem',
                  color: '#f0f6ff',
                  lineHeight: 1.1,
                }}>
                  Diario En
                </div>
                <div style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 800,
                  fontSize: '1.3rem',
                  color: '#22d3ee',
                  lineHeight: 1.1,
                }}>
                  Modo Avión
                </div>
              </div>
            </div>

            <p style={{
              color: '#94a3b8',
              fontSize: '1rem',
              lineHeight: '1.7',
              marginBottom: '36px',
            }}>
              Tu pasaporte digital. Captura cada paisaje, guarda las coordenadas de tus aventuras y preserva los recuerdos de tus viajes para siempre.
            </p>

            {/* Citas */}
            <div style={{
              borderLeft: '3px solid #06b6d4',
              paddingLeft: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}>
              {[
                { text: '«El mundo es un libro y aquellos que no viajan solo leen una página.»', author: 'San Agustín' },
                { text: '«Invertir en viajar es invertir en uno mismo.»', author: 'Matthew Karsten' },
              ].map((cita, i) => (
                <div key={i}>
                  <p style={{ color: '#cbd5e1', fontSize: '0.9rem', fontStyle: 'italic', lineHeight: '1.6', marginBottom: '4px' }}>
                    {cita.text}
                  </p>
                  <span style={{ color: '#22d3ee', fontSize: '0.8rem', fontWeight: 600 }}>— {cita.author}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats decorativos */}
          <div style={{ display: 'flex', gap: '24px', marginTop: '40px' }}>
            {[{ num: '∞', label: 'Destinos' }, { num: '100%', label: 'Seguro' }, { num: '24/7', label: 'Acceso' }].map((s) => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.2rem', color: '#22d3ee' }}>{s.num}</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── PANEL DERECHO (Formulario) ── */}
        <div style={{
          flex: 1,
          background: '#0b1426',
          padding: '48px 44px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          {/* Tabs */}
          <div style={{
            display: 'flex',
            gap: '0',
            marginBottom: '36px',
            background: 'rgba(255,255,255,0.04)',
            borderRadius: '12px',
            padding: '4px',
          }}>
            {['Iniciar Sesión', 'Registrarse'].map((tab, i) => {
              const active = (i === 0) === isLogin;
              return (
                <button
                  key={tab}
                  onClick={() => { setIsLogin(i === 0); reset(); }}
                  style={{
                    flex: 1, padding: '10px 16px',
                    background: active ? '#172848' : 'transparent',
                    color: active ? '#22d3ee' : '#64748b',
                    border: active ? '1px solid rgba(34,211,238,0.2)' : '1px solid transparent',
                    borderRadius: '9px',
                    fontFamily: 'DM Sans, sans-serif',
                    fontWeight: active ? 600 : 400,
                    fontSize: '0.95rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <h2 style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: '1.8rem',
            color: '#f0f6ff',
            marginBottom: '28px',
            lineHeight: 1.2,
          }}>
            {isLogin ? '¡Bienvenido de vuelta! 👋' : '¡Comienza tu aventura! 🌍'}
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

            {!isLogin && (
              <div>
                <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '6px' }}>
                  Nombre completo
                </label>
                <input
                  type="text"
                  {...register('nombre')}
                  placeholder="Tu nombre de explorador"
                  style={{
                    width: '100%', padding: '13px 16px',
                    background: 'rgba(6,11,24,0.8)',
                    border: errors.nombre ? '1px solid #ef4444' : '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '10px', fontSize: '1rem',
                    color: '#f0f6ff', outline: 'none',
                    transition: 'border-color 0.2s',
                  }}
                />
                {errors.nombre && <span style={{ color: '#f87171', fontSize: '0.82rem', marginTop: '4px', display: 'block' }}>{errors.nombre.message}</span>}
              </div>
            )}

            <div>
              <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '6px' }}>
                Correo electrónico
              </label>
              <input
                type="email"
                {...register('email')}
                placeholder="tu@correo.com"
                style={{
                  width: '100%', padding: '13px 16px',
                  background: 'rgba(6,11,24,0.8)',
                  border: errors.email ? '1px solid #ef4444' : '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '10px', fontSize: '1rem',
                  color: '#f0f6ff', outline: 'none',
                  transition: 'border-color 0.2s',
                }}
              />
              {errors.email && <span style={{ color: '#f87171', fontSize: '0.82rem', marginTop: '4px', display: 'block' }}>{errors.email.message}</span>}
            </div>

            <div>
              <label style={{ display: 'block', color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500, marginBottom: '6px' }}>
                Contraseña
              </label>
              <input
                type="password"
                {...register('password')}
                placeholder="Mínimo 6 caracteres"
                style={{
                  width: '100%', padding: '13px 16px',
                  background: 'rgba(6,11,24,0.8)',
                  border: errors.password ? '1px solid #ef4444' : '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '10px', fontSize: '1rem',
                  color: '#f0f6ff', outline: 'none',
                  transition: 'border-color 0.2s',
                }}
              />
              {errors.password && <span style={{ color: '#f87171', fontSize: '0.82rem', marginTop: '4px', display: 'block' }}>{errors.password.message}</span>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                marginTop: '8px',
                padding: '15px',
                background: isSubmitting ? '#0e7490' : 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '12px',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                fontFamily: 'Syne, sans-serif',
                fontWeight: 700,
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                boxShadow: isSubmitting ? 'none' : '0 4px 20px rgba(6,182,212,0.35)',
                transition: 'all 0.2s ease',
              }}
            >
              {isSubmitting
                ? 'Procesando...'
                : isLogin
                  ? '✈️ Entrar a mi Bitácora'
                  : '🌍 Crear Pasaporte'
              }
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
