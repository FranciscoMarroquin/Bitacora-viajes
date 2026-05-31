import mongoose from 'mongoose';

const NoteSchema = new mongoose.Schema({
  // 1. Datos básicos del viaje con validaciones estrictas
  title: { 
    type: String, 
    required: true, 
    trim: true, 
    minlength: [3, 'El título debe tener al menos 3 caracteres'] 
  },
  destination: { 
    type: String, 
    required: true, 
    trim: true 
  },
  body: { 
    type: String, 
    required: true,
    minlength: [10, 'Cuéntanos un poco más sobre tu viaje (mínimo 10 caracteres)']
  },
  
  // 2. LA LLAVE MAESTRA: Relación estricta con el Usuario (Autor)
  author: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true,
    index: true // Optimiza las consultas para buscar "Mis Viajes"
  },
  
  // 3. Preparación para Multer (Fotos del viaje)
  attachments: [{ 
    url: String, 
    filename: String,
    mimeType: String 
  }],

  // 4. Metadatos adicionales
  tags: [{ type: String }],
  isPublic: { type: Boolean, default: false } // Para diferenciar viajes privados de públicos

}, { 
  timestamps: true, // Crea automáticamente createdAt y updatedAt
  toJSON: { virtuals: true }, // Permite que los campos "Virtuales" se envíen al frontend
  toObject: { virtuals: true }
});

// ==========================================
// OPTIMIZACIONES DE NIVEL EXCELENTE
// ==========================================

// A. Índices de Texto: Permitirá a Cristian implementar una barra de búsqueda ultra rápida
NoteSchema.index({ title: 'text', destination: 'text', body: 'text' });

// B. Campos Virtuales: Genera un "resumen" al vuelo sin ocupar espacio en disco
NoteSchema.virtual('summary').get(function () {
  if (!this.body) return '';
  return this.body.length > 80 ? `${this.body.slice(0, 77)}...` : this.body;
});

export default mongoose.model('Note', NoteSchema);