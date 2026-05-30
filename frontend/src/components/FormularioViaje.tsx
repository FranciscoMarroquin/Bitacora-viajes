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
      // Hacemos la petición POST a la ruta de viajes (asumiendo que tus compañeros la llamarán '/viajes' o '/notes') [cite: 724]
      await clienteAxios.post('/viajes', data);
      
      alert("🗺️ ¡Destino guardado con éxito en tu Bitácora!");
      reset(); // Limpiamos el formulario tras el éxito
    } catch (error: any) {
      // El interceptor de Axios ya normalizó este error, solo lo mostramos [cite: 680]
      alert("❌ Error al guardar el viaje: " + error.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(241, 0, 0, 0.1)' }}>
      <h2 style={{ borderBottom: '2px solid #ec0b0b', paddingBottom: '10px' }}>Registrar Nuevo Destino</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
        
        <input 
          {...register('titulo', { required: true })} 
          placeholder="Título del viaje (ej. Aventura en Cancún)" 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} 
        />
        
        <textarea 
          {...register('descripcion', { required: true })} 
          placeholder="Describe tu experiencia (mínimo 10 caracteres)..." 
          rows={4} 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} 
        />
        
        <input 
          {...register('ubicacion', { required: true })} 
          placeholder="Ubicación (ej. Quintana Roo, México)" 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} 
        />
        
        <input 
          type="date" 
          {...register('fechaVisita', { required: true })} 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} 
        />
        
        <button 
          type="submit" 
          disabled={cargando} // Deshabilitamos el botón para evitar doble envío [cite: 743]
          style={{ 
            padding: '12px', 
            backgroundColor: cargando ? '#ccc' : '#0066ff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px', 
            cursor: cargando ? 'not-allowed' : 'pointer', 
            fontWeight: 'bold' 
          }}>
          {cargando ? 'Guardando destino...' : 'Guardar Viaje'}
        </button>
      </form>
    </div>
  );
}