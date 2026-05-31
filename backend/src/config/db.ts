import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bitacora_viajes';
    
    // Agregamos el timeout de 5 segundos (Fail-Fast)
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    
    console.log('📦 Bóveda de MongoDB conectada con éxito.');
  } catch (error) {
    console.error('❌ Error conectando a MongoDB Atlas. Revisa tu IP y tu conexión a internet:', error);
    process.exit(1);
  }
};