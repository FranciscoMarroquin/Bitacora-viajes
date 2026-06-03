import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import client from '../api/axiosClient';

interface FormData {
  titulo: string;
  destino: string;
  fechaVuelo: string;
  descripcion: string;
}

const getApiMessage = (error: unknown) => {
  if (typeof error === 'object' && error && 'response' in error) {
    const response = (error as { response?: { data?: { message?: string } } }).response;
    return response?.data?.message;
  }

  if (error instanceof Error) return error.message;
  return undefined;
};

export default function FormularioViaje() {
  const { register, handleSubmit, formState: { isSubmitting, errors } } = useForm<FormData>();
  const navigate = useNavigate();

  const onSubmit = async (data: FormData) => {
    try {
      // Envía los datos al backend de Juan Francisco [cite: 735, 743]
      await client.post('/viajes', data);
      toast.success("🛫 ¡Nuevo destino registrado en tu Bitácora!");
      navigate('/'); // Regresa al Dashboard
    } catch (error) {
      toast.error(getApiMessage(error) || "❌ Falla de comunicación con la base de datos.");
    }
  };

  const glassInput = {
    width: '100%', padding: '15px', borderRadius: '10px', 
    border: '1px solid var(--border-color)', fontSize: '1rem',
    backgroundColor: 'var(--input-bg)', color: 'var(--texto-principal)',
    outline: 'none', marginBottom: '20px', transition: 'all 0.3s ease'
  };

  return (
    <div style={{ padding: '40px 20px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ 
        width: '100%', maxWidth: '600px', background: 'var(--tarjeta-bg)', 
        backdropFilter: 'blur(20px)', borderRadius: '24px', padding: '40px', 
        boxShadow: 'var(--sombra)', border: '1px solid var(--border-color)' 
      }}>
        
        <h2 style={{ color: 'white', fontSize: '2rem', marginTop: 0, marginBottom: '10px' }}>Sellar Nuevo Pasaporte 🎒</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '30px' }}>Añade los detalles de tu nueva aventura.</p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          
          <input type="text" {...register('titulo', { required: 'El título es obligatorio' })} placeholder="Título del recuerdo (ej. Verano en Cancún)" style={glassInput} />
          {errors.titulo && <span style={{color: '#fca5a5', display: 'block', marginTop: '-15px', marginBottom: '15px'}}>{errors.titulo.message}</span>}

          <input type="text" {...register('destino', { required: 'El destino es obligatorio' })} placeholder="Destino / Coordenadas" style={glassInput} />
          {errors.destino && <span style={{color: '#fca5a5', display: 'block', marginTop: '-15px', marginBottom: '15px'}}>{errors.destino.message}</span>}

          <input type="date" {...register('fechaVuelo', { required: 'La fecha es obligatoria' })} style={{...glassInput, color: 'var(--texto-principal)'}} />
          {errors.fechaVuelo && <span style={{color: '#fca5a5', display: 'block', marginTop: '-15px', marginBottom: '15px'}}>{errors.fechaVuelo.message}</span>}

          <textarea {...register('descripcion')} placeholder="Escribe los detalles de tu viaje..." rows={4} style={{...glassInput, resize: 'none'}} />

          {/* El botón de Multer / Arrastrar Fotos irá aquí después [cite: 745] */}

          <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
            <button type="button" onClick={() => navigate('/')} style={{ 
              flex: 1, padding: '15px', background: 'transparent', color: 'white', 
              border: '1px solid var(--border-color)', borderRadius: '10px', cursor: 'pointer' 
            }}>
              Cancelar Vuelo
            </button>
            <button type="submit" disabled={isSubmitting} style={{ 
              flex: 2, padding: '15px', background: '#0ea5e9', color: 'white', 
              border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' 
            }}>
              {isSubmitting ? 'Guardando en los servidores...' : 'Guardar Aventura 🛫'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
