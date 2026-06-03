import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import type { CSSProperties } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { z } from 'zod';
import client from '../api/axiosClient';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const createTravelSchema = z.object({
  destination: z
    .string()
    .trim()
    .min(2, 'El destino debe tener al menos 2 caracteres')
    .max(80, 'El destino no debe superar 80 caracteres'),
  date: z.string().min(1, 'La fecha es obligatoria'),
  description: z
    .string()
    .trim()
    .min(10, 'La descripción debe tener al menos 10 caracteres')
    .max(500, 'La descripción no debe superar 500 caracteres'),
  image: z
    .custom<FileList>(
      (files) => files instanceof FileList && files.length > 0,
      'La imagen es obligatoria'
    )
    .refine(
      (files) => files[0]?.size <= MAX_IMAGE_SIZE,
      'La imagen no debe superar 5MB'
    )
    .refine(
      (files) => ACCEPTED_IMAGE_TYPES.includes(files[0]?.type),
      'Solo se permiten imágenes JPG, PNG o WebP'
    ),
});

type TravelFormValues = z.infer<typeof createTravelSchema>;

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  return 'Falla de comunicación con la base de datos.';
};

export default function FormularioViaje() {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<TravelFormValues>({
    resolver: zodResolver(createTravelSchema),
  });

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const onSubmit = async (data: TravelFormValues) => {
    try {
      const image = data.image.item(0);

      if (!image) {
        toast.error('Selecciona una imagen para tu viaje.');
        return;
      }

      const formData = new FormData();
      formData.append('destination', data.destination);
      formData.append('date', data.date);
      formData.append('description', data.description);
      formData.append('image', image);

      await client.post('/viajes', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      toast.success('Nuevo destino registrado en tu Bitácora.');
      await queryClient.invalidateQueries({ queryKey: ['misViajes'] });
      navigate('/');
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const glassInput: CSSProperties = {
    width: '100%',
    padding: '15px',
    borderRadius: '10px',
    border: '1px solid var(--border-color)',
    fontSize: '1rem',
    backgroundColor: 'var(--input-bg)',
    color: 'var(--texto-principal)',
    outline: 'none',
    marginBottom: '20px',
    transition: 'all 0.3s ease',
  };

  const errorStyle: CSSProperties = {
    color: '#fca5a5',
    display: 'block',
    marginTop: '-15px',
    marginBottom: '15px',
  };

  return (
    <div style={{ padding: '40px 20px', display: 'flex', justifyContent: 'center' }}>
      <div
        style={{
          width: '100%',
          maxWidth: '600px',
          background: 'var(--tarjeta-bg)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          padding: '40px',
          boxShadow: 'var(--sombra)',
          border: '1px solid var(--border-color)',
        }}
      >
        <h2 style={{ color: 'white', fontSize: '2rem', marginTop: 0, marginBottom: '10px' }}>
          Sellar Nuevo Pasaporte
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '30px' }}>
          Añade los detalles de tu nueva aventura.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <input
            type="text"
            {...register('destination')}
            placeholder="Destino (ej. Lerdo, Durango)"
            style={glassInput}
          />
          {errors.destination && <span style={errorStyle}>{errors.destination.message}</span>}

          <input
            type="date"
            {...register('date')}
            style={{ ...glassInput, color: 'var(--texto-principal)' }}
          />
          {errors.date && <span style={errorStyle}>{errors.date.message}</span>}

          <textarea
            {...register('description')}
            placeholder="Escribe los detalles de tu viaje..."
            rows={4}
            style={{ ...glassInput, resize: 'none' }}
          />
          {errors.description && <span style={errorStyle}>{errors.description.message}</span>}

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            {...register('image')}
            style={{ ...glassInput, color: 'var(--texto-principal)' }}
          />
          {errors.image && <span style={errorStyle}>{errors.image.message}</span>}

          <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
            <button
              type="button"
              onClick={() => navigate('/')}
              style={{
                flex: 1,
                padding: '15px',
                background: 'transparent',
                color: 'white',
                border: '1px solid var(--border-color)',
                borderRadius: '10px',
                cursor: 'pointer',
              }}
            >
              Cancelar Vuelo
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                flex: 2,
                padding: '15px',
                background: '#0ea5e9',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                fontWeight: 'bold',
              }}
            >
              {isSubmitting ? 'Guardando en los servidores...' : 'Guardar Aventura'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
