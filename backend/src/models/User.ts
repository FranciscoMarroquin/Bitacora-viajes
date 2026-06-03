import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

// 1. Definimos los planos del Viajero (Esquema)
const UserSchema = new mongoose.Schema({
  email: { 
    type: String, 
    required: true, 
    unique: true, 
    lowercase: true // Normalización de datos
  },
  password: { 
    type: String, 
    required: true 
  },
  name: { 
    type: String 
  },
  role: { 
    type: String, 
    enum: ['user', 'admin'], // Requisito RBAC para el Nivel Excelente
    default: 'user' 
  },
}, { timestamps: true });

// 🛡️ 2. HOOK PRE-SAVE: El guardia de seguridad de la base de datos
UserSchema.pre('save', async function (next: any) {
  // Si la contraseña no fue modificada, saltamos el proceso
  if (!this.isModified('password')) return next();
  
  // Generamos un 'salt' criptográfico con factor de costo 12 (Nivel Excelente)
  const salt = await bcrypt.genSalt(12);
  
  // Hasheamos la contraseña antes de guardarla en MongoDB Atlas
  this.password = await bcrypt.hash(this.password, salt);
  
  next(); // Avanzamos al siguiente proceso de Mongoose
});

// 🔑 3. MÉTODO PERSONALIZADO: Para verificar credenciales en el Login
UserSchema.methods.comparePassword = function (candidate: string) {
  return bcrypt.compare(candidate, this.password);
};

// 4. Exportamos el modelo para que authController lo pueda leer
export default mongoose.model('User', UserSchema);