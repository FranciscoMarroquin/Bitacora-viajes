import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
// import clienteAxios from '../api/axiosClient'; 
import { toast } from 'react-toastify';

export default function FormularioViaje() {
  const { register, handleSubmit, reset } = useForm();
  const [cargando, setCargando] = useState(false);
  
  // Estado de Satisfacción en lugar de Calificación
  const [satisfaccion, setSatisfaccion] = useState(5);
  
  // Estados para Drag & Drop (Nivel Arquitecto) [cite: 745]
  const [imagen, setImagen] = useState<File | null>(null);
  const [imagenPreview, setImagenPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const procesarArchivo = (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('❌ Por favor, sube solo imágenes (JPG, PNG).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) { 
      toast.error('❌ La imagen es muy pesada. Máximo 5MB.');
      return;
    }
    setImagen(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagenPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files) {
      procesarArchivo(e.dataTransfer.files);
    }
  };

  const manejarImagen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; 
    if (file) procesarArchivo(file);
  };

  // Envío empaquetado (FormData) [cite: 740, 745]
  const onSubmit = async (data: any) => {
    if (!imagen) {
      toast.warning("⚠️ No olvides adjuntar una foto de tu destino.");
      return;
    }
    
    setCargando(true);
    try {
      const formData = new FormData();
      formData.append('titulo', data.titulo);
      formData.append('ubicacion', data.ubicacion);
      formData.append('descripcion', data.descripcion);
      formData.append('fechaVisita', data.fechaVisita);
      formData.append('satisfaccion', satisfaccion.toString()); // Campo de BD actualizado
      formData.append('imagen', imagen); 

      // await clienteAxios.post('/viajes', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      await new Promise(resolve => setTimeout(resolve, 2000)); 
      
      toast.success("🗺️ ¡Aventura guardada con éxito en tu Diario!");
      reset(); 
      setSatisfaccion(5);
      setImagen(null);
      setImagenPreview(null);
    } catch (error: any) {
      toast.error("❌ Error al guardar la aventura: " + error.message);
    } finally {
      setCargando(false);
    }
  };

  const glassInputStyle = {
    width: '100%', padding: '14px', borderRadius: '10px', 
    border: '1px solid rgba(255, 255, 255, 0.4)', fontSize: '1rem',
    backgroundColor: 'rgba(255, 255, 255, 0.9)', 
    color: '#0f172a', outline: 'none',
    transition: 'all 0.3s ease', boxSizing: 'border-box' as const
  };

  return (
    <div style={{ width: '100%', maxWidth: '800px', margin: '40px auto', padding: '30px', background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(15px)', borderRadius: '20px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
      <h2 style={{ color: '#0f172a', marginBottom: '25px', fontSize: '2rem', textAlign: 'center' }}>Registrar Nueva Aventura ✈️</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: '#334155', fontWeight: 'bold' }}>Título de la Aventura</label>
            <input {...register('titulo', { required: true })} placeholder="Ej. Atardecer en Tulum" style={glassInputStyle} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: '#334155', fontWeight: 'bold' }}>📍 Ubicación</label>
            <input {...register('ubicacion', { required: true })} placeholder="Ej. Quintana Roo, México" style={glassInputStyle} />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#334155', fontWeight: 'bold' }}>📝 Diario de Viaje</label>
          <textarea {...register('descripcion', { required: true })} placeholder="Describe los colores, los olores, la experiencia..." rows={4} style={{ ...glassInputStyle, resize: 'vertical' }} />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', alignItems: 'center' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: '#334155', fontWeight: 'bold' }}>📅 Fecha de Visita</label>
            <input type="date" {...register('fechaVisita', { required: true })} style={glassInputStyle} />
          </div>
          
          <div style={{ textAlign: 'center', backgroundColor: 'rgba(255,255,255,0.7)', padding: '10px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.4)' }}>
            <label style={{ display: 'block', marginBottom: '5px', color: '#334155', fontWeight: 'bold' }}>⭐ Nivel de Satisfacción</label>
            <div style={{ fontSize: '1.8rem', cursor: 'pointer', display: 'flex', justifyContent: 'center', gap: '5px' }}>
              {[1-5].map(estrella => (
                <span key={estrella} onClick={() => setSatisfaccion(estrella)} style={{ color: estrella <= satisfaccion ? '#f59e0b' : '#cbd5e1', transition: 'color 0.2s' }}>
                  ★
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: '#334155', fontWeight: 'bold' }}>📸 Fotografía del Destino</label>
          <div 
            style={{ 
              border: `2px dashed ${dragActive ? '#10b981' : '#0ea5e9'}`, 
              borderRadius: '12px', padding: '30px', 
              textAlign: 'center', 
              backgroundColor: dragActive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.6)',
              position: 'relative', overflow: 'hidden', transition: 'all 0.3s'
            }}
            onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop}
          >
            {imagenPreview ? (
              <div style={{ position: 'relative' }}>
                <img src={imagenPreview} alt="Vista previa" style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '8px', objectFit: 'cover' }} />
                <button type="button" onClick={() => { setImagen(null); setImagenPreview(null); }} style={{ position: 'absolute', top: '10px', right: '10px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', fontWeight: 'bold' }}>✕</button>
              </div>
            ) : (
              <>
                <div style={{ fontSize: '3rem', marginBottom: '10px' }}>☁️</div>
                <p style={{ color: '#0ea5e9', fontWeight: 'bold', margin: '0 0 10px 0' }}>Arrastra tu foto aquí o haz clic para explorar</p>
                <p style={{ color: '#64748b', fontSize: '0.85rem', margin: 0 }}>Soporta JPG, PNG (Max 5MB)</p>
                <input ref={inputRef} type="file" accept="image/*" onChange={manejarImagen} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }} />
              </>
            )}
          </div>
        </div>
        
        <button 
          type="submit" disabled={cargando}
          style={{ 
            padding: '16px', marginTop: '10px',
            background: cargando ? '#94a3b8' : 'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)', 
            color: '#ffffff', border: 'none', borderRadius: '10px', 
            cursor: cargando ? 'not-allowed' : 'pointer', fontWeight: '900', fontSize: '1.2rem',
            textTransform: 'uppercase', letterSpacing: '2px', transition: 'all 0.3s ease',
            boxShadow: cargando ? 'none' : '0 8px 20px rgba(16, 185, 129, 0.3)'
          }}
        >
          {cargando ? '✈️ Guardando en diario...' : '🎒 Guardar Aventura'}
        </button>
      </form>
    </div>
  );
}