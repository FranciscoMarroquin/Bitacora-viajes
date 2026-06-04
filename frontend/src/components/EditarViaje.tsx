import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState, type CSSProperties } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { z } from 'zod';
import { useTheme } from '../context/ThemeContext';
import { travelService } from '../services/travelService';
import type { Viaje } from './TarjetaViaje';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const schema = z.object({
  destination: z.string().trim().min(2, 'Mínimo 2 caracteres').max(80, 'Máximo 80 caracteres'),
  date: z.string().min(1, 'La fecha es obligatoria'),
  description: z.string().trim().min(10, 'Mínimo 10 caracteres').max(500, 'Máximo 500 caracteres'),
  image: z
    .custom<FileList>()
    .optional()
    .refine(
      (f) => !f || f.length === 0 || f[0]?.size <= MAX_IMAGE_SIZE,
      'La imagen no debe superar 5MB',
    )
    .refine(
      (f) => !f || f.length === 0 || ACCEPTED_TYPES.includes(f[0]?.type),
      'Solo JPG, PNG o WebP',
    ),
});

type FormValues = z.infer<typeof schema>;

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:5000/api';
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, '');

const getImageUrl = (image?: string) => {
  if (!image) return null;
  if (image.startsWith('http://') || image.startsWith('https://')) return image;
  return `${API_ORIGIN}${image.startsWith('/') ? image : `/${image}`}`;
};

export default function EditarViaje() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { isDark } = useTheme();

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const { data: viaje, isLoading, isError } = useQuery<Viaje>({
    queryKey: ['viaje', id],
    queryFn: () => travelService.getById(id!) as Promise<Viaje>,
    enabled: !!id,
    retry: 1,
  });

  const { register, handleSubmit, formState: { isSubmitting, errors }, setValue, reset } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  // Poblar el formulario cuando llegan los datos — solo una vez por carga de viaje.
  // BUG ANTERIOR: estaba fuera de useEffect, se llamaba en cada render y podía
  // resetear campos mientras el usuario escribía.
  useEffect(() => {
    if (!viaje) return;
    const fechaISO = viaje.date
      ? new Date(viaje.date).toISOString().split('T')[0]
      : (viaje.fechaVisita ?? '');
    reset(
      {
        destination: viaje.destination ?? viaje.destino ?? viaje.titulo ?? '',
        date: fechaISO,
        description: viaje.description ?? viaje.descripcion ?? viaje.body ?? '',
      },
      { keepDirtyValues: true },
    );
  }, [viaje, reset]);

  const handleFile = (file: File) => {
    const dt = new DataTransfer();
    dt.items.add(file);
    setValue('image', dt.files, { shouldValidate: true });
    setPreviewUrl(URL.createObjectURL(file));
  };

  const onSubmit = async (data: FormValues) => {
    try {
      const fd = new FormData();
      fd.append('destination', data.destination);
      fd.append('date', data.date);
      fd.append('description', data.description);
      if (data.image && data.image.length > 0) {
        fd.append('image', data.image.item(0)!);
      }
      await travelService.update(id!, fd);
      toast.success('¡Bitácora actualizada con éxito!');
      queryClient.invalidateQueries({ queryKey: ['misViajes'] });
      queryClient.invalidateQueries({ queryKey: ['viaje', id] });
      navigate('/');
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Error al actualizar el viaje.');
    }
  };

  const bg = isDark ? 'rgba(11,20,38,0.85)' : 'rgba(255,255,255,0.95)';
  const cardBorder = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
  const textPrimary = isDark ? '#f0f6ff' : '#0f172a';
  const textMuted = isDark ? '#64748b' : '#64748b';
  const textSecondary = isDark ? '#94a3b8' : '#334155';

  const labelStyle: CSSProperties = {
    display: 'block', color: textSecondary,
    fontSize: '0.85rem', fontWeight: 500,
    marginBottom: '7px', fontFamily: 'DM Sans, sans-serif',
  };
  const inputStyle: CSSProperties = {
    width: '100%', padding: '13px 16px',
    background: isDark ? 'rgba(6,11,24,0.7)' : 'rgba(255,255,255,0.9)',
    border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'}`,
    borderRadius: '10px', fontSize: '0.97rem',
    color: textPrimary, outline: 'none',
    transition: 'border-color 0.2s', fontFamily: 'DM Sans, sans-serif',
  };
  const errStyle: CSSProperties = {
    color: '#f87171', fontSize: '0.8rem', marginTop: '5px', display: 'block',
  };

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '60px', color: textSecondary }}>
        Cargando bitácora...
      </div>
    );
  }

  if (isError || !viaje) {
    return (
      <div style={{
        textAlign: 'center', padding: '60px',
        background: 'rgba(239,68,68,0.1)', borderRadius: '16px',
        border: '1px solid rgba(239,68,68,0.3)',
      }}>
        <p style={{ color: '#fca5a5', fontWeight: 600, marginBottom: '16px' }}>
          No se pudo cargar el viaje. Verifica que el servidor esté activo y que este viaje te pertenezca.
        </p>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '10px 24px', background: 'rgba(239,68,68,0.2)',
            color: '#fca5a5', border: '1px solid rgba(239,68,68,0.4)',
            borderRadius: '8px', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
          }}
        >
          Volver al inicio
        </button>
      </div>
    );
  }

  const currentImageUrl = getImageUrl(viaje?.image ?? viaje?.imageUrl);

  return (
    <div style={{
      maxWidth: '680px', margin: '0 auto',
      background: bg, borderRadius: '20px', padding: '40px',
      border: `1px solid ${cardBorder}`,
      boxShadow: isDark ? '0 20px 60px rgba(0,0,0,0.5)' : '0 8px 32px rgba(0,0,0,0.1)',
    }}>
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: '1.7rem', color: textPrimary, margin: '0 0 6px',
        }}>
          ✏️ Editar Aventura
        </h2>
        <p style={{ color: textMuted, fontSize: '0.9rem', margin: 0 }}>
          Actualiza los detalles de este destino.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={labelStyle}>📌 Destino</label>
            <input
              type="text"
              {...register('destination')}
              placeholder="Ej. Atardecer en Tulum"
              style={{ ...inputStyle, borderColor: errors.destination ? '#ef4444' : (isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)') }}
            />
            {errors.destination && <span style={errStyle}>{errors.destination.message}</span>}
          </div>
          <div>
            <label style={labelStyle}>📅 Fecha de Visita</label>
            <input
              type="date"
              {...register('date')}
              style={{ ...inputStyle, colorScheme: isDark ? 'dark' : 'light', borderColor: errors.date ? '#ef4444' : (isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)') }}
            />
            {errors.date && <span style={errStyle}>{errors.date.message}</span>}
          </div>
        </div>

        <div>
          <label style={labelStyle}>📖 Diario de Viaje</label>
          <textarea
            {...register('description')}
            placeholder="Describe los colores, los olores, la experiencia..."
            rows={4}
            style={{ ...inputStyle, resize: 'vertical', borderColor: errors.description ? '#ef4444' : (isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)') }}
          />
          {errors.description && <span style={errStyle}>{errors.description.message}</span>}
        </div>

        <div>
          <label style={labelStyle}>📸 Fotografía del Destino <span style={{ color: textMuted, fontWeight: 400 }}>(opcional — mantiene la actual si no cambias)</span></label>
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault(); setDragOver(false);
              const file = e.dataTransfer.files?.[0];
              if (file) handleFile(file);
            }}
            onClick={() => document.getElementById('fileInputEdit')?.click()}
            style={{
              border: `2px dashed ${dragOver ? '#22d3ee' : errors.image ? '#ef4444' : (isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)')}`,
              borderRadius: '14px', padding: '24px 20px',
              textAlign: 'center', cursor: 'pointer',
              background: dragOver ? 'rgba(34,211,238,0.05)' : (isDark ? 'rgba(6,11,24,0.5)' : 'rgba(0,0,0,0.02)'),
              transition: 'all 0.2s ease',
            }}
          >
            {previewUrl ? (
              <div>
                <img src={previewUrl} alt="Preview" style={{ maxHeight: '160px', borderRadius: '10px', objectFit: 'cover', marginBottom: '8px' }} />
                <p style={{ color: '#22d3ee', fontSize: '0.85rem', margin: 0 }}>Clic para cambiar foto</p>
              </div>
            ) : currentImageUrl ? (
              <div>
                <img src={currentImageUrl} alt="Actual" style={{ maxHeight: '160px', borderRadius: '10px', objectFit: 'cover', marginBottom: '8px' }} />
                <p style={{ color: textMuted, fontSize: '0.83rem', margin: 0 }}>Foto actual — arrastra o haz clic para reemplazar</p>
              </div>
            ) : (
              <>
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>☁️</div>
                <p style={{ color: '#22d3ee', fontWeight: 600, margin: '0 0 4px', fontSize: '0.95rem' }}>
                  Arrastra tu foto aquí o haz clic
                </p>
                <p style={{ color: textMuted, fontSize: '0.82rem', margin: 0 }}>JPG, PNG (Max 5MB)</p>
              </>
            )}
          </div>
          <input id="fileInputEdit" type="file" accept="image/jpeg,image/png,image/webp" style={{ display: 'none' }}
            onChange={(e) => { const file = e.target.files?.[0]; if (file) handleFile(file); }} />
          <input type="file" {...register('image')} style={{ display: 'none' }} />
          {errors.image && <span style={errStyle}>{errors.image.message}</span>}
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
          <button type="button" onClick={() => navigate('/')}
            style={{
              flex: 1, padding: '14px',
              background: 'transparent',
              color: textSecondary,
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'}`,
              borderRadius: '10px', fontFamily: 'DM Sans, sans-serif',
              fontWeight: 500, fontSize: '0.95rem', cursor: 'pointer', transition: 'all 0.2s',
            }}
          >
            Cancelar
          </button>
          <button type="submit" disabled={isSubmitting}
            style={{
              flex: 2, padding: '14px',
              background: isSubmitting ? '#0e7490' : 'linear-gradient(135deg, #06b6d4, #14b8a6)',
              color: '#fff', border: 'none', borderRadius: '10px',
              fontFamily: 'Syne, sans-serif', fontWeight: 700,
              fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.06em',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              boxShadow: isSubmitting ? 'none' : '0 4px 20px rgba(6,182,212,0.3)',
              transition: 'all 0.2s',
            }}
          >
            {isSubmitting ? 'Guardando...' : '✏️ Guardar Cambios'}
          </button>
        </div>
      </form>
    </div>
  );
}
