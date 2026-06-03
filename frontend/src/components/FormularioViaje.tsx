import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { useState, type CSSProperties } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { z } from 'zod';
import client from '../api/axiosClient';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const schema = z.object({
  destination: z.string().trim().min(2, 'Mínimo 2 caracteres').max(80, 'Máximo 80 caracteres'),
  date: z.string().min(1, 'La fecha es obligatoria'),
  description: z.string().trim().min(10, 'Mínimo 10 caracteres').max(500, 'Máximo 500 caracteres'),
  image: z
    .custom<FileList>((f) => f instanceof FileList && f.length > 0, 'La imagen es obligatoria')
    .refine((f) => f[0]?.size <= MAX_IMAGE_SIZE, 'La imagen no debe superar 5MB')
    .refine((f) => ACCEPTED_TYPES.includes(f[0]?.type), 'Solo JPG, PNG o WebP'),
});

type FormValues = z.infer<typeof schema>;

const label: CSSProperties = {
  display: 'block',
  color: '#94a3b8',
  fontSize: '0.85rem',
  fontWeight: 500,
  marginBottom: '7px',
  fontFamily: 'DM Sans, sans-serif',
};

const inputStyle: CSSProperties = {
  width: '100%',
  padding: '13px 16px',
  background: 'rgba(6,11,24,0.7)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: '10px',
  fontSize: '0.97rem',
  color: '#f0f6ff',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  fontFamily: 'DM Sans, sans-serif',
};

const errStyle: CSSProperties = {
  color: '#f87171',
  fontSize: '0.8rem',
  marginTop: '5px',
  display: 'block',
};

export default function FormularioViaje() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { isSubmitting, errors }, setValue, watch } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const handleFile = (file: File) => {
    const dt = new DataTransfer();
    dt.items.add(file);
    setValue('image', dt.files, { shouldValidate: true });
    setPreviewUrl(URL.createObjectURL(file));
  };

  const onSubmit = async (data: FormValues) => {
    try {
      const image = data.image.item(0)!;
      const fd = new FormData();
      fd.append('destination', data.destination);
      fd.append('date', data.date);
      fd.append('description', data.description);
      fd.append('image', image);
      await client.post('/viajes', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('¡Nuevo destino registrado en tu Bitácora!');
      await queryClient.invalidateQueries({ queryKey: ['misViajes'] });
      navigate('/');
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Error al guardar el viaje.');
    }
  };

  return (
    <div style={{
      background: 'rgba(11,20,38,0.85)',
      borderRadius: '20px',
      padding: '40px',
      border: '1px solid rgba(255,255,255,0.08)',
      boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
    }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h2 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: '1.7rem', color: '#f0f6ff', margin: '0 0 6px',
        }}>
          🧳 Registrar Nueva Aventura
        </h2>
        <p style={{ color: '#64748b', fontSize: '0.9rem', margin: 0 }}>
          Añade los detalles de tu nuevo destino.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Fila: Título + Ubicación */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={label}>📌 Destino</label>
            <input
              type="text"
              {...register('destination')}
              placeholder="Ej. Atardecer en Tulum"
              style={{ ...inputStyle, borderColor: errors.destination ? '#ef4444' : 'rgba(255,255,255,0.12)' }}
            />
            {errors.destination && <span style={errStyle}>{errors.destination.message}</span>}
          </div>
          <div>
            <label style={label}>📅 Fecha de Visita</label>
            <input
              type="date"
              {...register('date')}
              style={{
                ...inputStyle,
                colorScheme: 'dark',
                borderColor: errors.date ? '#ef4444' : 'rgba(255,255,255,0.12)',
              }}
            />
            {errors.date && <span style={errStyle}>{errors.date.message}</span>}
          </div>
        </div>

        {/* Descripción */}
        <div>
          <label style={label}>📖 Diario de Viaje</label>
          <textarea
            {...register('description')}
            placeholder="Describe los colores, los olores, la experiencia..."
            rows={4}
            style={{
              ...inputStyle,
              resize: 'vertical',
              borderColor: errors.description ? '#ef4444' : 'rgba(255,255,255,0.12)',
            }}
          />
          {errors.description && <span style={errStyle}>{errors.description.message}</span>}
        </div>

        {/* Foto - Drag & Drop */}
        <div>
          <label style={label}>📸 Fotografía del Destino</label>
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const file = e.dataTransfer.files?.[0];
              if (file) handleFile(file);
            }}
            onClick={() => document.getElementById('fileInput')?.click()}
            style={{
              border: `2px dashed ${dragOver ? '#22d3ee' : errors.image ? '#ef4444' : 'rgba(255,255,255,0.15)'}`,
              borderRadius: '14px',
              padding: '32px 20px',
              textAlign: 'center',
              cursor: 'pointer',
              background: dragOver ? 'rgba(34,211,238,0.05)' : 'rgba(6,11,24,0.5)',
              transition: 'all 0.2s ease',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {previewUrl ? (
              <div>
                <img
                  src={previewUrl}
                  alt="Preview"
                  style={{ maxHeight: '180px', borderRadius: '10px', objectFit: 'cover', marginBottom: '8px' }}
                />
                <p style={{ color: '#22d3ee', fontSize: '0.85rem', margin: 0 }}>Clic para cambiar foto</p>
              </div>
            ) : (
              <>
                <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>☁️</div>
                <p style={{ color: '#22d3ee', fontWeight: 600, margin: '0 0 4px', fontSize: '0.97rem' }}>
                  Arrastra tu foto aquí o haz clic para explorar
                </p>
                <p style={{ color: '#475569', fontSize: '0.82rem', margin: 0 }}>
                  Soporta JPG, PNG (Max 5MB)
                </p>
              </>
            )}
          </div>
          <input
            id="fileInput"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            style={{ display: 'none' }}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
          {/* Input oculto para react-hook-form */}
          <input type="file" {...register('image')} style={{ display: 'none' }} />
          {errors.image && <span style={errStyle}>{errors.image.message}</span>}
        </div>

        {/* Botones */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
          <button
            type="button"
            onClick={() => navigate('/')}
            style={{
              flex: 1,
              padding: '14px',
              background: 'transparent',
              color: '#94a3b8',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '10px',
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: 500,
              fontSize: '0.95rem',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              flex: 2,
              padding: '14px',
              background: isSubmitting ? '#0e7490' : 'linear-gradient(135deg, #06b6d4, #14b8a6)',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              fontFamily: 'Syne, sans-serif',
              fontWeight: 700,
              fontSize: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              boxShadow: isSubmitting ? 'none' : '0 4px 20px rgba(6,182,212,0.3)',
              transition: 'all 0.2s',
            }}
          >
            {isSubmitting ? 'Guardando...' : '🧳 Guardar Aventura'}
          </button>
        </div>
      </form>
    </div>
  );
}
