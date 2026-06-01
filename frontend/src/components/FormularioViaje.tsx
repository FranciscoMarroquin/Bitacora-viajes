import { useState } from 'react';
import { useForm } from 'react-hook-form';
import clienteAxios from '../api/axiosClient';
import { toast } from 'react-toastify';

export default function FormularioViaje() {
  const { register, handleSubmit, reset } = useForm();
  const [cargando, setCargando] = useState(false);

  const onSubmit = async (data: any) => {
    setCargando(true);
    try {
      await clienteAxios.post('/viajes', data);
      toast.success("🗺️ ¡Aventura guardada con éxito en tu Bitácora!");
      reset(); 
    } catch (error: any) {
      toast.error("❌ Error al guardar la aventura: " + error.message);
    } finally {
      setCargando(false);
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
      <h2 style={{ 
        color: '#0f172a', 
        borderBottom: '3px solid #f97316', 
        paddingBottom: '12px',
        marginTop: '0',
        fontSize: '1.8rem',
        textAlign: 'center'
      }}>
        ✈️ Registrar Nuevo Destino
      </h2>
      
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '25px' }}>
        
        <input 
          {...register('titulo', { required: true })} 
          placeholder="Título del viaje (ej. Aventura en Cancún)" 
          // Corrección Arquitectónica: color '#0f172a' explícito para alto contraste [cite: 30, 425]
          style={{ padding: '14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem', backgroundColor: '#f8fafc', color: '#0f172a' }} 
        />
        
        <textarea 
          {...register('descripcion', { required: true })} 
          placeholder="Describe tu experiencia (mínimo 10 caracteres)..." 
          rows={5} 
          style={{ padding: '14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem', backgroundColor: '#f8fafc', resize: 'vertical', color: '#0f172a' }} 
        />
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <input 
            {...register('ubicacion', { required: true })} 
            placeholder="Ubicación (ej. Quintana Roo)" 
            style={{ padding: '14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem', backgroundColor: '#f8fafc', color: '#0f172a' }} 
          />
          <input 
            type="date" 
            {...register('fechaVisita', { required: true })} 
            style={{ padding: '14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem', backgroundColor: '#f8fafc', color: '#0f172a' }} 
          />
        </div>
        
        <button 
          type="submit" 
          disabled={cargando}
          style={{ 
            padding: '16px', 
            marginTop: '10px',
            backgroundColor: cargando ? '#fdba74' : '#f97316', 
            color: '#ffffff', 
            border: 'none', 
            borderRadius: '8px', 
            cursor: cargando ? 'not-allowed' : 'pointer', 
            fontWeight: '800',
            fontSize: '1.1rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 6px rgba(249, 115, 22, 0.2)'
          }}>
          {cargando ? 'Guardando destino...' : 'Guardar Aventura'}
        </button>
      </form>
    </div>
  );
}