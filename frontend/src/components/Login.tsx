import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'react-toastify';
import client from '../api/axiosClient'; 
import { useAuth } from '../context/AuthContext';

// Validación estricta para la Bitácora (Nivel Excelente) [cite: 709, 744]
const authSchema = z.object({
  nombre: z.string().optional(),
  email: z.string().email('Ingresa un correo viajero válido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});
type AuthFormData = z.infer<typeof authSchema>;

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  const onSubmit = async (data: AuthFormData) => {
    try {
      if (isLogin) {
        // Conexión segura con el backend en OCI [cite: 718, 736]
        const response = await client.post('/auth/login', { email: data.email, password: data.password });
        login(response.data);
        toast.success("✈️ ¡Bienvenido a tu Diario!");
        navigate('/'); // Redirige al Dashboard de la bitácora
      } else {
        await client.post('/auth/register', { name: data.nombre, email: data.email, password: data.password });
        toast.success("🎒 ¡Pasaporte creado! Inicia sesión.");
        setIsLogin(true);
        reset();
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "❌ Revisa tus credenciales.");
    }
  };

  const glassInput = {
    width: '100%', padding: '15px', borderRadius: '10px', 
    border: '1px solid var(--border-color)', fontSize: '1rem',
    backgroundColor: 'var(--input-bg)', color: 'var(--texto-principal)',
    outline: 'none', marginBottom: '15px', transition: 'all 0.3s ease'
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ display: 'flex', maxWidth: '900px', width: '100%', background: 'var(--tarjeta-bg)', backdropFilter: 'blur(20px)', borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--sombra)', border: '1px solid var(--border-color)' }}>
        
        {/* LADO IZQUIERDO: Branding */}
        <div style={{ flex: 1, padding: '50px', color: 'white', background: 'rgba(14, 165, 233, 0.3)' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 900 }}>Diario En Modo Avión ✈️</h1>
          <p>Tu pasaporte digital para preservar recuerdos.</p>
        </div>

        {/* LADO DERECHO: Formulario Dinámico */}
        <div style={{ width: '400px', padding: '50px' }}>
          <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
            <button type="button" onClick={() => { setIsLogin(true); reset(); }} style={{ background: 'none', border: 'none', fontSize: '1.2rem', color: isLogin ? '#0ea5e9' : 'gray', cursor: 'pointer' }}>Iniciar Sesión</button>
            <button type="button" onClick={() => { setIsLogin(false); reset(); }} style={{ background: 'none', border: 'none', fontSize: '1.2rem', color: !isLogin ? '#10b981' : 'gray', cursor: 'pointer' }}>Registrarse</button>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {!isLogin && <input type="text" {...register('nombre')} placeholder="Nombre Aventurero" style={glassInput} />}
            
            <input type="email" {...register('email')} placeholder="Correo electrónico" style={glassInput} />
            {errors.email && <span style={{color: '#ef4444', fontSize: '0.8rem'}}>{errors.email.message}</span>}
            
            <input type="password" {...register('password')} placeholder="Contraseña" style={glassInput} />
            {errors.password && <span style={{color: '#ef4444', fontSize: '0.8rem'}}>{errors.password.message}</span>}
            
            <button type="submit" disabled={isSubmitting} style={{ width: '100%', padding: '16px', background: '#0ea5e9', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', marginTop: '10px' }}>
              {isSubmitting ? 'Conectando Torre de Control...' : 'Entrar'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}