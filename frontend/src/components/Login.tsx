<<<<<<< HEAD
// ==========================================
// CÓDIGO FUSIONADO: src/pages/Login.tsx
// ==========================================
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'react-toastify'; // Notificaciones de nivel Excelente [cite: 744]

// Importaciones lógicas de la arquitectura de Cristian [cite: 718, 719]
import client from '../api/axiosClient'; 
import { useAuth } from '../context/AuthContext';

// 1. Esquema de Validación de Zod Dinámico (Cubre Registro y Login)
const authSchema = z.object({
  nombre: z.string().optional(),
  email: z.string().email('Ingresa un correo viajero válido'),
  password: z.string().min(6, 'Mínimo 6 caracteres para tu seguridad'),
});

type AuthFormData = z.infer<typeof authSchema>;
=======
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)

const FRASES = [
  "«El mundo es un libro y aquellos que no viajan solo leen una página.» – San Agustín",
  "«Viajar es descubrir que todos están equivocados sobre los otros países.» – Aldous Huxley",
  "«No hay tierras extrañas. Quien viaja es el único extraño.» – R.L. Stevenson",
  "«Invertir en viajar es invertir en uno mismo.» – Matthew Karsten"
];

export default function Login() {
<<<<<<< HEAD
  const navigate = useNavigate();
  const { login } = useAuth(); // Hook de Cristian [cite: 718]
  
  const [isLogin, setIsLogin] = useState(true);
  const [frase, setFrase] = useState(FRASES);

  // 2. Inicialización del Motor de Formularios de Cristian
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  // Carrusel de UI de Goytia
=======
  const { loginSimulado } = useAuth();
  const navigate = useNavigate();
  
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [frase, setFrase] = useState(FRASES);

<<<<<<< HEAD
  // Cambiar frase cada 5 segundos
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
=======
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
  useEffect(() => {
    const intervalo = setInterval(() => {
      setFrase(FRASES[Math.floor(Math.random() * FRASES.length)]);
    }, 5000);
    return () => clearInterval(intervalo);
  }, []);

<<<<<<< HEAD
  // 3. Petición HTTP Real hacia la API MERN (Requisito de la rúbrica) [cite: 735]
  const onSubmit = async (data: AuthFormData) => {
    try {
      if (isLogin) {
        // Lógica de Login de Cristian
        const response = await client.post('/auth/login', { email: data.email, password: data.password });
        login(response.data); // Guarda token y datos en el Contexto [cite: 718]
        toast.success("✈️ ¡Bienvenido de vuelta a tu Diario!");
        navigate('/viajes'); // Redirigimos a la bitácora
      } else {
        // Lógica de Registro (Añadida para soportar tu pestaña "Registrarse")
        if (!data.nombre) {
          toast.error("Tu nombre es necesario para el pasaporte digital.");
          return;
        }
        await client.post('/auth/register', { name: data.nombre, email: data.email, password: data.password });
        toast.success("🎒 ¡Pasaporte creado exitosamente! Ahora inicia sesión.");
        setIsLogin(true); // Cambiamos a la vista de login
        reset(); // Limpiamos el formulario
      }
    } catch (error: any) {
      // Manejo estricto de errores de la API (Elemento #8) [cite: 735, 744]
      toast.error(error.response?.data?.message || "❌ Nubes de tormenta: Revisa tus credenciales.");
    }
  };

  // 4. Tus estilos de UI intactos
  const glassInput = {
    width: '100%', padding: '15px', borderRadius: '10px', 
    border: '1px solid var(--border-color)', fontSize: '1rem',
    backgroundColor: 'var(--input-bg)', color: 'var(--texto-principal)',
    outline: 'none', marginBottom: '15px', transition: 'all 0.3s ease'
  };

  return (
    <div style={{ minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{
        position: 'relative', zIndex: 10, display: 'flex', maxWidth: '900px', width: '100%',
        background: 'var(--tarjeta-bg)', backdropFilter: 'blur(20px)',
        borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--sombra)',
        border: '1px solid var(--border-color)', transition: 'all 0.4s ease'
      }}>
        
        {/* LADO IZQUIERDO (Tu diseño espectacular) */}
        <div style={{ flex: 1, padding: '50px', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'rgba(14, 165, 233, 0.3)' }}>
          <div>
            <h1 style={{ fontSize: '3rem', margin: '0 0 10px 0', fontWeight: 900, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>Diario En Modo Avión ✈️</h1>
            <p style={{ fontSize: '1.1rem', opacity: 0.9, lineHeight: 1.6, textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
              Tu pasaporte digital para preservar los recuerdos de tus viajes para siempre.
            </p>
            
            <div style={{ marginTop: '25px', padding: '15px', background: 'rgba(0,0,0,0.6)', borderRadius: '10px', fontSize: '0.9rem', borderLeft: '4px solid #f59e0b' }}>
              <p style={{ margin: '0 0 5px 0', fontWeight: 'bold', color: '#fcd34d' }}>🔑 Cuentas de Acceso (QA):</p>
              <p style={{ margin: '0 0 3px 0' }}><b>Admin:</b> admin@viajes.com / admin123</p>
              <p style={{ margin: 0 }}><b>Usuario:</b> goytia@viajes.com / viajes123</p>
            </div>
          </div>
          <div style={{ background: 'rgba(0,0,0,0.4)', padding: '20px', borderRadius: '15px', borderLeft: '4px solid #10b981', marginTop: '20px' }}>
=======
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLogin) {
      // Separación estricta de cuentas exigida por la rúbrica [cite: 740, 751]
      if (email === 'admin@viajes.com' && password === 'admin123') {
        loginSimulado({ nombre: "Jefe de Expedición (Admin)", email, rol: "admin" });
        toast.success("👑 ¡Bienvenido al Panel de Control, Administrador!");
        navigate('/admin'); 
      } else if (email === 'goytia@viajes.com' && password === 'viajes123') {
        loginSimulado({ nombre: "Arquitecto Goytia", email, rol: "user" });
        toast.success("✈️ ¡Bienvenido de vuelta a tu Diario En Modo Avión!");
        navigate('/'); 
      } else {
        toast.error("❌ Credenciales incorrectas.");
      }
    } else {
      toast.info("🛠️ El registro está siendo conectado al backend por el equipo.");
    }
  };

  const glassInput = {
    width: '100%', padding: '15px', borderRadius: '10px', 
    border: '1px solid var(--border-color)', fontSize: '1rem',
    backgroundColor: 'var(--input-bg)', color: 'var(--texto-principal)',
    outline: 'none', marginBottom: '15px', transition: 'all 0.3s ease'
  };

  return (
    <div style={{ minHeight: '100vh', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      {/* Contenedor Principal conectado a las variables CSS */}
      <div style={{
        position: 'relative', zIndex: 10, display: 'flex', maxWidth: '900px', width: '100%',
        background: 'var(--tarjeta-bg)', backdropFilter: 'blur(20px)',
        borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--sombra)',
        border: '1px solid var(--border-color)', transition: 'all 0.4s ease'
      }}>
        
        {/* LADO IZQUIERDO */}
        <div style={{ flex: 1, padding: '50px', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'rgba(14, 165, 233, 0.3)' }}>
          <div>
            <h1 style={{ fontSize: '3rem', margin: '0 0 10px 0', fontWeight: 900, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>Diario En Modo Avión ✈️</h1>
            <p style={{ fontSize: '1.1rem', opacity: 0.9, lineHeight: 1.6, textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
              Tu pasaporte digital para preservar los recuerdos de tus viajes para siempre.
            </p>
            
            {/* Panel informativo de cuentas */}
            <div style={{ marginTop: '25px', padding: '15px', background: 'rgba(0,0,0,0.6)', borderRadius: '10px', fontSize: '0.9rem', borderLeft: '4px solid #f59e0b' }}>
              <p style={{ margin: '0 0 5px 0', fontWeight: 'bold', color: '#fcd34d' }}>🔑 Cuentas de Acceso (QA):</p>
              <p style={{ margin: '0 0 3px 0' }}><b>Admin:</b> admin@viajes.com / admin123</p>
              <p style={{ margin: 0 }}><b>Usuario:</b> goytia@viajes.com / viajes123</p>
            </div>
          </div>
<<<<<<< HEAD
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '15px', borderLeft: '4px solid #10b981' }}>
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
=======
          <div style={{ background: 'rgba(0,0,0,0.4)', padding: '20px', borderRadius: '15px', borderLeft: '4px solid #10b981', marginTop: '20px' }}>
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
            <p style={{ margin: 0, fontStyle: 'italic', fontSize: '1.05rem' }}>{frase}</p>
          </div>
        </div>

<<<<<<< HEAD
<<<<<<< HEAD
        {/* LADO DERECHO (Inyección de React Hook Form) */}
        <div style={{ width: '400px', padding: '50px', background: 'transparent' }}>
          <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', borderBottom: '2px solid var(--border-color)', paddingBottom: '10px' }}>
            <button type="button" onClick={() => { setIsLogin(true); reset(); }} style={{ background: 'none', border: 'none', fontSize: '1.2rem', fontWeight: isLogin ? 800 : 500, color: isLogin ? '#0ea5e9' : 'var(--texto-secundario)', cursor: 'pointer' }}>Iniciar Sesión</button>
            <button type="button" onClick={() => { setIsLogin(false); reset(); }} style={{ background: 'none', border: 'none', fontSize: '1.2rem', fontWeight: !isLogin ? 800 : 500, color: !isLogin ? '#10b981' : 'var(--texto-secundario)', cursor: 'pointer' }}>Registrarse</button>
          </div>

          <h2 style={{ color: 'var(--texto-principal)', marginBottom: '25px', transition: 'color 0.3s ease' }}>
            {isLogin ? '¡Bienvenido de vuelta!' : 'Comienza tu aventura'}
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            
            {!isLogin && (
              <div style={{ marginBottom: '10px' }}>
                <input type="text" {...register('nombre')} placeholder="Nombre Aventurero" style={glassInput} />
                {errors.nombre && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '-10px' }}>{errors.nombre.message}</p>}
              </div>
            )}

            <div style={{ marginBottom: '10px' }}>
              <input type="email" {...register('email')} placeholder="Correo electrónico" style={glassInput} />
              {errors.email && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '-10px' }}>{errors.email.message}</p>}
            </div>

            <div style={{ marginBottom: '10px' }}>
              <input type="password" {...register('password')} placeholder="Contraseña" style={glassInput} />
              {errors.password && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '-10px' }}>{errors.password.message}</p>}
            </div>
            
            <button type="submit" disabled={isSubmitting} style={{ width: '100%', padding: '16px', background: isLogin ? 'linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%)' : 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: 'white', border: 'none', borderRadius: '10px', cursor: isSubmitting ? 'not-allowed' : 'pointer', fontWeight: 'bold', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', opacity: isSubmitting ? 0.7 : 1 }}>
              {isSubmitting ? 'Conectando...' : (isLogin ? 'Entrar a mi Diario' : 'Crear mi cuenta')}
            </button>
          </form>

=======
        {/* LADO DERECHO: Formulario de Login/Registro */}
        <div style={{ width: '400px', background: 'rgba(255, 255, 255, 0.9)', padding: '50px' }}>
          <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>
            <button onClick={() => setIsLogin(true)} style={{ background: 'none', border: 'none', fontSize: '1.2rem', fontWeight: isLogin ? 800 : 500, color: isLogin ? '#0ea5e9' : '#64748b', cursor: 'pointer' }}>
              Iniciar Sesión
            </button>
            <button onClick={() => setIsLogin(false)} style={{ background: 'none', border: 'none', fontSize: '1.2rem', fontWeight: !isLogin ? 800 : 500, color: !isLogin ? '#10b981' : '#64748b', cursor: 'pointer' }}>
              Registrarse
            </button>
=======
        {/* LADO DERECHO */}
        <div style={{ width: '400px', padding: '50px', background: 'transparent' }}>
          <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', borderBottom: '2px solid var(--border-color)', paddingBottom: '10px' }}>
            <button onClick={() => setIsLogin(true)} style={{ background: 'none', border: 'none', fontSize: '1.2rem', fontWeight: isLogin ? 800 : 500, color: isLogin ? '#0ea5e9' : 'var(--texto-secundario)', cursor: 'pointer' }}>Iniciar Sesión</button>
            <button onClick={() => setIsLogin(false)} style={{ background: 'none', border: 'none', fontSize: '1.2rem', fontWeight: !isLogin ? 800 : 500, color: !isLogin ? '#10b981' : 'var(--texto-secundario)', cursor: 'pointer' }}>Registrarse</button>
>>>>>>> fb9a102 (feat(ui): finalizacion de vistas, modo oscuro y rbac admin)
          </div>

          <h2 style={{ color: 'var(--texto-principal)', marginBottom: '25px', transition: 'color 0.3s ease' }}>
            {isLogin ? '¡Bienvenido de vuelta!' : 'Comienza tu aventura'}
          </h2>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <input type="text" placeholder="Nombre completo" required value={nombre} onChange={e => setNombre(e.target.value)} style={glassInput} />
            )}
            <input type="email" placeholder="Correo electrónico" required value={email} onChange={e => setEmail(e.target.value)} style={glassInput} />
            <input type="password" placeholder="Contraseña" required value={password} onChange={e => setPassword(e.target.value)} style={glassInput} />
            
            <button type="submit" style={{ width: '100%', padding: '16px', background: isLogin ? 'linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%)' : 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
              {isLogin ? 'Entrar a mi Diario' : 'Crear mi cuenta'}
            </button>
          </form>
>>>>>>> 830b9fe (feat(ui): implementacion de Login inmersivo, Rutas Protegidas, y Formulario con Drag & Drop para el Diario En Modo Avion)
        </div>
      </div>
    </div>
  );
}
