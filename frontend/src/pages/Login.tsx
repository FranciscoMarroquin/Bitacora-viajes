import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod';
import client from '../api/axiosClient';
import { useAuth } from '../context/useAuth';

const loginSchema = z.object({
  email: z.string().email('Ingresa un correo valido'),
  password: z.string().min(1, 'La contrasena es obligatoria'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setServerError('');

    try {
      const response = await client.post('/auth/login', data);
      login(response.data);
      navigate('/viajes');
    } catch {
      setServerError('No se pudo iniciar sesion. Revisa tus credenciales.');
    }
  };

  return (
    <main>
      <h1>Iniciar sesion</h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor="email">Correo</label>
        <input id="email" type="email" {...register('email')} />
        {errors.email && <p>{errors.email.message}</p>}

        <label htmlFor="password">Contrasena</label>
        <input id="password" type="password" {...register('password')} />
        {errors.password && <p>{errors.password.message}</p>}

        {serverError && <p>{serverError}</p>}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>

      <p>
        No tienes cuenta? <Link to="/registro">Registrate</Link>
      </p>
    </main>
  );
}