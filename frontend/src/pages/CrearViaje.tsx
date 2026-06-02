import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState, type ChangeEvent } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { travelService } from '../services/travelService';

const MAX_IMAGE_SIZE = 5 * 1024 * 1025;
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const createTravelSchema = z.object(
    {
        destination: z.string().min(1, 'el destino es obligatorio'),
        date: z.string().min(1, 'La fecha es obligatoria'),
        description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
        image: 
        z.instanceof(FileList)
        .refine((files) => files.length === 1, 'La imagen es obligatoria')
        .refine((files) => files[0]?.size <= MAX_IMAGE_SIZE, 'La imagen no debe superar 5MB')
        .refine((files) => ACCEPTED_IMAGE_TYPES.includes(files[0]?.type),
    'Solo se permiten imagenes JPG, PNG o WEBP'),
    }
);

type CreateTravelFormData = z.infer<typeof createTravelSchema>;

export default function CrearViaje()
{
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [previewUrl, setPreviewUrl] = useState('');

    const
    {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<CreateTravelFormData>(
        {
            resolver: zodResolver(createTravelSchema),
        }
    );

    const mutation = useMutation(
        {
            mutationFn: travelService.create,
            onSuccess: async () =>
            {
                await queryClient.invalidateQueries({ queryKey: ['viajes']});
                navigate('/viajes');
            },
        }
    );

  const onImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      setPreviewUrl('');
      return;
    }

    setPreviewUrl(URL.createObjectURL(file));
  };

  const onSubmit = (data: CreateTravelFormData) => {
    const formData = new FormData();

    formData.append('destination', data.destination);
    formData.append('date', data.date);
    formData.append('description', data.description);
    formData.append('image', data.image[0]);

    mutation.mutate(formData);
  };

  return (
    <main>
      <h1>Registrar viaje</h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label htmlFor="destination">Destino</label>
        <input id="destination" type="text" {...register('destination')} />
        {errors.destination && <p>{errors.destination.message}</p>}

        <label htmlFor="date">Fecha</label>
        <input id="date" type="date" {...register('date')} />
        {errors.date && <p>{errors.date.message}</p>}

        <label htmlFor="description">Descripcion</label>
        <textarea id="description" rows={5} {...register('description')} />
        {errors.description && <p>{errors.description.message}</p>}

        <label htmlFor="image">Imagen del viaje</label>
        <input
          id="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          {...register('image', { onChange: onImageChange })}
        />
        {errors.image && <p>{errors.image.message}</p>}

        {previewUrl && <img src={previewUrl} alt="Vista previa del viaje" width="240" />}

        {mutation.isError && <p>No se pudo registrar el viaje. Intenta nuevamente.</p>}

        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Guardando...' : 'Guardar viaje'}
        </button>
      </form>
    </main>
  );
}