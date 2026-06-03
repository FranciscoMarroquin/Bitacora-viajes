import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import client from '../api/axiosClient';

const schema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Correo inválido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
});

type FormData = z.infer<typeof schema>;

export default function Register() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      await client.post('/auth/register', data);
      toast.success('Cuenta creada correctamente. Inicia sesión.');
      navigate('/login');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al registrar');
    }
  };

  const inputStyle = {
    width: '100%', padding: '12px', borderRadius: '8px',
    border: '1px solid #cbd5e1', fontSize: '1rem',
    backgroundColor: '#f8fafc', marginBottom: '4px',
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #0ea5e9, #10b981)',
    }}>
      <div style={{
        background: '#fff', borderRadius: '16px', padding: '40px',
        width: '100%', maxWidth: '420px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
      }}>
        <h1 style={{ color: '#0f172a', fontSize: '1.8rem', marginBottom: '8px' }}>✈️ Crear cuenta</h1>
        <p style={{ color: '#64748b', marginBottom: '24px' }}>Únete a la Bitácora de Viajes</p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <input type="text" {...register('name')} placeholder="Nombre completo" style={inputStyle} />
          {errors.name && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: '8px' }}>{errors.name.message}</p>}

          <input type="email" {...register('email')} placeholder="Correo electrónico" style={inputStyle} />
          {errors.email && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: '8px' }}>{errors.email.message}</p>}

          <input type="password" {...register('password')} placeholder="Contraseña (mín. 8 caracteres)" style={inputStyle} />
          {errors.password && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: '8px' }}>{errors.password.message}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: '100%', padding: '14px', marginTop: '16px',
              background: '#0ea5e9', color: '#fff', border: 'none',
              borderRadius: '8px', fontSize: '1rem', fontWeight: 'bold',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              opacity: isSubmitting ? 0.7 : 1,
            }}
          >
            {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', color: '#64748b' }}>
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" style={{ color: '#0ea5e9', fontWeight: 'bold' }}>Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}
