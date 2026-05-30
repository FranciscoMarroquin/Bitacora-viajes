import { useState } from 'react';
import { useForm } from 'react-hook-form';
// Importamos tu cliente Axios configurado con interceptores [cite: 680, 714]
import clienteAxios from '../api/axiosClient';

export default function FormularioViaje() {
  const { register, handleSubmit, reset } = useForm();
  const [cargando, setCargando] = useState(false); // Estado para feedback visual [cite: 734]

  const onSubmit = async (data: any) => {
    setCargando(true);
    try {
      // Hacemos la petición POST a la API [cite: 724]
      await clienteAxios.post('/viajes', data);
      
      alert("🗺️ ¡Destino guardado con éxito en tu Bitácora!");
      reset(); 
    } catch (error: any) {
      alert("❌ Error al guardar el viaje: " + error.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{ 
      padding: '25px', 
      maxWidth: '500px', 
      margin: '0 auto', 
      backgroundColor: '#ffffff', 
      borderRadius: '12px', 
      // Sombra neutra y elegante que hace que la tarjeta resalte sin ensuciar los colores [cite: 417]
      boxShadow: '0 8px 20px rgba(0,0,0,0.08)',
      border: '1px solid #f1f5f9'
    }}>
      {/* Título en azul marino profundo (#0f172a) y borde cian vibrante (#0ea5e9) para excelente contraste [cite: 425] */}
      <h2 style={{ 
        color: '#0f172a', 
        borderBottom: '3px solid #0ea5e9', 
        paddingBottom: '12px',
        marginTop: '0',
        fontSize: '1.5rem'
      }}>
        ✈️ Registrar Nuevo Destino
      </h2>
      
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }}>
        
        <input 
          {...register('titulo', { required: true })} 
          placeholder="Título del viaje (ej. Aventura en Cancún)" 
          style={{ padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', color: '#334155', backgroundColor: '#f8fafc' }} 
        />
        
        <textarea 
          {...register('descripcion', { required: true })} 
          placeholder="Describe tu experiencia (mínimo 10 caracteres)..." 
          rows={4} 
          style={{ padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', color: '#334155', backgroundColor: '#f8fafc', resize: 'vertical' }} 
        />
        
        <input 
          {...register('ubicacion', { required: true })} 
          placeholder="Ubicación (ej. Quintana Roo, México)" 
          style={{ padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', color: '#334155', backgroundColor: '#f8fafc' }} 
        />
        
        <input 
          type="date" 
          {...register('fechaVisita', { required: true })} 
          style={{ padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e1', color: '#334155', backgroundColor: '#f8fafc' }} 
        />
        
        <button 
          type="submit" 
          disabled={cargando}
          style={{ 
            padding: '14px', 
            // El botón usa el mismo color cian vibrante que la línea del título para dar consistencia visual [cite: 73]
            backgroundColor: cargando ? '#94a3b8' : '#0ea5e9', 
            color: '#ffffff', 
            border: 'none', 
            borderRadius: '6px', 
            cursor: cargando ? 'not-allowed' : 'pointer', 
            fontWeight: 'bold',
            fontSize: '1rem',
            transition: 'background-color 0.2s ease'
          }}>
          {cargando ? 'Guardando destino...' : 'Guardar Viaje'}
        </button>
      </form>
    </div>
  );
}