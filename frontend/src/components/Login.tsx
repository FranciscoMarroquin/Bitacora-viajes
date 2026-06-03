import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

// Conexión estricta a la arquitectura de producción [cite: 715, 742]
import client from '../api/axiosClient';
import { useAuth } from '../context/useAuth'; // Verifica que la ruta coincida con tu estructura

// Validación Zod requerida para Nivel Excelente [cite: 741]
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
  const { login } = useAuth(); // Usamos la función real del contexto [cite: 685]

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  const onSubmit = async (data: AuthFormData) => {
    try {
      if (isLogin) {
        // Flujo real de autenticación hacia el backend [cite: 719, 743]
        const res = await client.post('/auth/login', { email: data.email, password: data.password });
        login(res.data); // Guarda el JWT real en localStorage
        toast.success("Acceso autorizado. Cargando bitácora...");
        navigate('/');
      } else {
        // Flujo real de registro
        await client.post('/auth/register', { name: data.nombre, email: data.email, password: data.password });
        toast.success("Pasaporte creado correctamente. Por favor inicia sesión.");
        setIsLogin(true);
        reset();
      }
    } catch (error) {
      toast.error(getApiMessage(error) || "Error de comunicación con el servidor.");
    }
  };

  // Estilos de inputs rescatados de tu diseño original
  const glassInput = {
    width: '100%', padding: '14px', borderRadius: '8px', 
    border: '1px solid var(--border-color, #cbd5e1)', fontSize: '1rem',
    backgroundColor: 'var(--input-bg, #f8fafc)', color: 'var(--texto-principal, #0f172a)',
    outline: 'none', marginBottom: '5px', transition: 'all 0.3s ease'
  };

  return (
    <div style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop')",
      backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed',
      minHeight: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'fixed', top: 0, left: 0, zIndex: 100
    }}>
      {/* Capa de oscurecimiento */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)' }}></div>
      
      {/* Tarjeta Central Dividida */}
      <div style={{ position: 'relative', display: 'flex', width: '900px', maxWidth: '95%', background: '#fff', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)', minHeight: '550px' }}>
        
        {/* Panel Izquierdo (Diseño e Información) */}
        <div style={{ flex: 1, background: 'linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)', padding: '40px', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h1 style={{ fontSize: '3rem', margin: '0 0 20px 0', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>BitácoraApp 🗺️</h1>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '40px', opacity: 0.9 }}>
            Tu pasaporte digital. Captura cada paisaje, guarda las coordenadas de tus aventuras y preserva los recuerdos de tus viajes para siempre en un solo lugar.
          </p>
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px', fontSize: '0.95rem', fontStyle: 'italic', lineHeight: '1.5', borderLeft: '4px solid #10b981' }}>
            «El mundo es un libro y aquellos que no viajan solo leen una página.» – San Agustín<br/><br/>
            «Invertir en viajar es invertir en uno mismo.» – Matthew Karsten
          </div>
        </div>

        {/* Panel Derecho (Formulario Funcional) */}
        <div style={{ flex: 1, padding: '50px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', backgroundColor: '#ffffff' }}>
          
          <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', borderBottom: '2px solid #f1f5f9', paddingBottom: '10px' }}>
            <span onClick={() => { setIsLogin(true); reset(); }} style={{ cursor: 'pointer', fontWeight: 'bold', fontSize: '1.2rem', color: isLogin ? '#0ea5e9' : '#94a3b8', borderBottom: isLogin ? '3px solid #0ea5e9' : 'none', paddingBottom: '5px' }}>Iniciar Sesión</span>
            <span onClick={() => { setIsLogin(false); reset(); }} style={{ cursor: 'pointer', fontWeight: 'bold', fontSize: '1.2rem', color: !isLogin ? '#0ea5e9' : '#94a3b8', borderBottom: !isLogin ? '3px solid #0ea5e9' : 'none', paddingBottom: '5px' }}>Registrarse</span>
          </div>

          <h2 style={{ fontSize: '2rem', color: '#0f172a', margin: '0 0 30px 0' }}>
            {isLogin ? '¡Bienvenido de vuelta!' : '¡Comienza tu aventura!'}
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }} noValidate>
            
            {!isLogin && (
              <div>
                <input type="text" {...register('nombre')} placeholder="Nombre completo" style={glassInput} />
                {errors.nombre && <span style={{ color: '#ef4444', fontSize: '0.85rem' }}>{errors.nombre.message}</span>}
              </div>
            )}

            <div>
              <input type="email" {...register('email')} placeholder="Correo electrónico" style={glassInput} />
              {errors.email && <span style={{ color: '#ef4444', fontSize: '0.85rem' }}>{errors.email.message}</span>}
            </div>

            <div>
              <input type="password" {...register('password')} placeholder="Contraseña" style={glassInput} />
              {errors.password && <span style={{ color: '#ef4444', fontSize: '0.85rem' }}>{errors.password.message}</span>}
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              style={{ 
                padding: '16px', marginTop: '20px', backgroundColor: '#0ea5e9', color: '#ffffff', 
                border: 'none', borderRadius: '8px', cursor: isSubmitting ? 'not-allowed' : 'pointer', 
                fontWeight: '800', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px', 
                boxShadow: '0 4px 15px rgba(14, 165, 233, 0.3)', opacity: isSubmitting ? 0.7 : 1
              }}>
              {isSubmitting ? 'Procesando...' : (isLogin ? 'Entrar a mi Bitácora' : 'Crear Pasaporte')}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
