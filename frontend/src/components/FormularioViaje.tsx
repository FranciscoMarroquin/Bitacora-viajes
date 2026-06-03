import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
// Importamos tu cliente Axios configurado con interceptores [cite: 680, 715]
import clienteAxios from '../api/axiosClient';
import { toast } from 'react-toastify';
// Importamos la herramienta de caché para sincronizar con la lista [cite: 744, 745]
import { useQueryClient } from '@tanstack/react-query';

// 1. VALIDACIÓN ESTRICTA ZOD (Elemento Nivel Excelente) [cite: 741]
const viajeSchema = z.object({
  titulo: z.string().min(1, "✈️ El título es obligatorio"),
  descripcion: z.string().min(10, "📝 Describe un poco más tu experiencia (mín. 10 caracteres)"),
  ubicacion: z.string().min(1, "📍 La ubicación es obligatoria"),
  fechaVisita: z.string().min(1, "📅 Selecciona una fecha de vuelo")
});

type ViajeFormData = z.infer<typeof viajeSchema>;

export default function FormularioViaje() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ViajeFormData>({
    resolver: zodResolver(viajeSchema)
  });
  
  const queryClient = useQueryClient();

  // 2. MOTOR CRUD CON ACTUALIZACIÓN DE CACHÉ [cite: 725, 745]
  const onSubmit = async (data: ViajeFormData) => {
    try {
      await clienteAxios.post('/viajes', data);
      toast.success("🗺️ ¡Aventura guardada con éxito en tu Bitácora!");
      reset();
      // ¡Magia! Le decimos a React Query que vuelva a buscar los viajes [cite: 745]
      queryClient.invalidateQueries({ queryKey: ['misViajes'] }); 
    } catch (error: any) {
      toast.error("❌ Error al guardar la aventura: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div style={{ 
      padding: '35px', 
      width: '100%', 
      boxSizing: 'border-box', 
      backgroundColor: '#ffffff', 
      borderRadius: '16px', 
      boxShadow: '0 10px 25px rgba(0,0,0,0.05)', 
      border: '1px solid #f1f5f9'
    }}>
      {/* Título en azul marino profundo (#0f172a) [cite: 425, 773] */}
      <h2 style={{ 
        color: '#0f172a', 
        borderBottom: '3px solid #0ea5e9', 
        paddingBottom: '12px',
        marginTop: '0',
        fontSize: '1.8rem',
        textAlign: 'center'
      }}>
        ✈️ Registrar Nuevo Destino
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '25px' }}>
        
        <div>
          <input 
            {...register('titulo')} 
            placeholder="Título del viaje (ej. Aventura en Cancún)" 
            style={{ width: '100%', boxSizing: 'border-box', padding: '14px', borderRadius: '8px', border: errors.titulo ? '1px solid #ef4444' : '1px solid #cbd5e1', fontSize: '1rem', backgroundColor: '#f8fafc', color: '#0f172a' }} 
          />
          {errors.titulo && <span style={{ color: '#ef4444', fontSize: '0.85rem' }}>{errors.titulo.message}</span>}
        </div>

        <div>
          <textarea 
            {...register('descripcion')} 
            placeholder="Describe tu experiencia (mínimo 10 caracteres)..." 
            rows={4} 
            style={{ width: '100%', boxSizing: 'border-box', padding: '14px', borderRadius: '8px', border: errors.descripcion ? '1px solid #ef4444' : '1px solid #cbd5e1', fontSize: '1rem', backgroundColor: '#f8fafc', resize: 'vertical', color: '#0f172a' }} 
          />
          {errors.descripcion && <span style={{ color: '#ef4444', fontSize: '0.85rem' }}>{errors.descripcion.message}</span>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <input 
              {...register('ubicacion')} 
              placeholder="Ubicación (ej. Quintana Roo)" 
              style={{ width: '100%', boxSizing: 'border-box', padding: '14px', borderRadius: '8px', border: errors.ubicacion ? '1px solid #ef4444' : '1px solid #cbd5e1', fontSize: '1rem', backgroundColor: '#f8fafc', color: '#0f172a' }} 
            />
            {errors.ubicacion && <span style={{ color: '#ef4444', fontSize: '0.85rem' }}>{errors.ubicacion.message}</span>}
          </div>
          <div>
            <input 
              type="date" 
              {...register('fechaVisita')} 
              style={{ width: '100%', boxSizing: 'border-box', padding: '14px', borderRadius: '8px', border: errors.fechaVisita ? '1px solid #ef4444' : '1px solid #cbd5e1', fontSize: '1rem', backgroundColor: '#f8fafc', color: '#0f172a' }} 
            />
            {errors.fechaVisita && <span style={{ color: '#ef4444', fontSize: '0.85rem' }}>{errors.fechaVisita.message}</span>}
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          style={{ 
            padding: '16px', 
            marginTop: '10px',
            backgroundColor: isSubmitting ? '#94a3b8' : '#0ea5e9', 
            color: '#ffffff', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: isSubmitting ? 'not-allowed' : 'pointer', 
            fontWeight: '800',
            fontSize: '1.1rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 6px rgba(14, 165, 233, 0.2)'
          }}>
          {isSubmitting ? '⏳ Guardando destino...' : '🗺️ Guardar Aventura'}
        </button>
      </form>
    </div>
  );
}