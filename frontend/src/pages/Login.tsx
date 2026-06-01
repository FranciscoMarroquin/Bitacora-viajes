// src/pages/Login.tsx
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data: any) => {
    toast.info("Verificando credenciales de viajero...");
    
    // Simulación: El Integrante 2 conectará esto al backend de verdad [cite: 718]
    setTimeout(() => {
      toast.success("¡Bienvenido a tu Bitácora!");
      navigate('/'); 
    }, 1500);
  };

  return (
    <>
      {/* CSS inyectado para lograr un diseño "Mobile-First" responsivo [cite: 63, 422] */}
      <style>{`
        .login-container { display: flex; min-height: 100vh; width: 100vw; background-color: #fff; }
        .login-gallery { flex: 1.5; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 15px; padding: 15px; background-color: #0f172a; }
        .login-form-section { flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 40px 8%; background-color: #ffffff; box-shadow: -15px 0 30px rgba(0,0,0,0.1); z-index: 10; min-width: 400px; }
        .img-wrapper { position: relative; overflow: hidden; border-radius: 16px; }
        .img-wrapper img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
        .img-wrapper:hover img { transform: scale(1.05); }
        .img-tag { position: absolute; bottom: 20px; left: 20px; color: white; font-weight: 800; font-size: 1.2rem; text-shadow: 2px 2px 4px rgba(0,0,0,0.8); }
        
        @media (max-width: 900px) {
          .login-gallery { display: none; /* Ocultamos las fotos en celulares para dar prioridad al formulario */ }
          .login-form-section { min-width: 100%; padding: 40px 20px; }
        }
      `}</style>

      <div className="login-container">
        
        {/* PANEL IZQUIERDO: Galería Visual Inmersiva */}
        <div className="login-gallery">
          <div className="img-wrapper">
            <img src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=800&q=80" alt="Playa Tropical" />
            <div className="img-tag">🏝️ Paraísos Tropicales</div>
          </div>
          <div className="img-wrapper">
            <img src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=80" alt="Desierto" />
            <div className="img-tag">🏜️ Desiertos Infinitos</div>
          </div>
          <div className="img-wrapper" style={{ gridColumn: '1 / 3' }}>
            <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80" alt="Montañas" />
            <div className="img-tag" style={{ fontSize: '2rem' }}>⛰️ Explora el Mundo</div>
          </div>
        </div>

        {/* PANEL DERECHO: Formulario de Autenticación */}
        <div className="login-form-section">
          <div style={{ maxWidth: '400px', width: '100%', margin: '0 auto' }}>
            <h1 style={{ color: '#0f172a', margin: '0 0 10px 0', fontSize: '2.8rem', fontWeight: '900' }}>✈️ TravelLog</h1>
            <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '40px', lineHeight: '1.5' }}>
              Tu pasaporte digital. Inicia sesión para registrar tu próxima gran aventura.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              <div style={{ textAlign: 'left' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#334155', fontWeight: 'bold' }}>Correo Electrónico</label>
                <input 
                  type="email"
                  {...register('email', { required: true })} 
                  placeholder="explorador@mundo.com" 
                  style={{ width: '100%', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem', boxSizing: 'border-box', color: '#0f172a', backgroundColor: '#f8fafc', transition: 'border 0.3s' }} 
                />
              </div>

              <div style={{ textAlign: 'left' }}>
                <label style={{ display: 'block', marginBottom: '8px', color: '#334155', fontWeight: 'bold' }}>Contraseña</label>
                <input 
                  type="password"
                  {...register('password', { required: true })} 
                  placeholder="••••••••" 
                  style={{ width: '100%', padding: '16px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '1rem', boxSizing: 'border-box', color: '#0f172a', backgroundColor: '#f8fafc', transition: 'border 0.3s' }} 
                />
              </div>

              <button 
                type="submit" 
                style={{ 
                  padding: '18px', 
                  marginTop: '15px',
                  backgroundColor: '#0ea5e9', // Azul océano vibrante
                  color: '#ffffff', 
                  border: 'none', 
                  borderRadius: '10px', 
                  cursor: 'pointer', 
                  fontWeight: '800',
                  fontSize: '1.1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(14, 165, 233, 0.3)'
                }}>
                Acceder a mi Bitácora
              </button>
            </form>

            <div style={{ marginTop: '40px', textAlign: 'center', borderTop: '1px solid #e2e8f0', paddingTop: '20px' }}>
              <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
                ¿Aún no tienes pasaporte? <span style={{ color: '#f97316', cursor: 'pointer', fontWeight: 'bold', transition: 'color 0.2s' }}>Regístrate gratis</span>
              </p>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
