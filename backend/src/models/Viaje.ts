import mongoose from 'mongoose';

const ViajeSchema = new mongoose.Schema({
  destination: { type: String, required: true, trim: true },
  date: { type: Date, required: true },
  description: { type: String, required: true },
  image: { type: String }, // Guardaremos la URL o ruta generada por Multer
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }
}, { timestamps: true }); // Timestamps automáticos (createdAt, updatedAt)

export default mongoose.model('Viaje', ViajeSchema);