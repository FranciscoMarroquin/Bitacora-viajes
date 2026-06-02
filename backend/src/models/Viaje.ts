import mongoose from 'mongoose';

const ViajeSchema = new mongoose.Schema({
  destination: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  imageUrl: { type: String }, // Aquí guardaremos la ruta local de Multer
  // 👇 Requisito de Rúbrica Excelente: Relación usuario-recurso
  autor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export default mongoose.model('Viaje', ViajeSchema);