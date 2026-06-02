import { useForm } from 'react-hook-form';

export default function FormularioViaje() {
  // register enlaza los inputs al estado, handleSubmit maneja el envío [cite: 724]
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    // Por ahora solo veremos los datos en consola. Más adelante los enviaremos al backend de Francisco/Cristian.
    console.log("Datos del viaje listos para enviar:", data);
    alert("¡Viaje capturado en memoria! Revisa la consola.");
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
      <h2 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Registrar Nuevo Destino</h2>
      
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
          style={{ padding: '12px', backgroundColor: '#0066ff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Guardar Viaje
        </button>
      </form>
    </div>
  );
}