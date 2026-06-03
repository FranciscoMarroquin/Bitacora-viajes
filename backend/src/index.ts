console.log('⚡ [1/3] Iniciando lectura del Archivo Maestro...');
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path'; // 🚨 NUEVO: Requerido para resolver la ruta de las fotos

// Importamos la aduana y rutas de la Bitácora de Viajes
import viajesRoutes from './routes/viajes';
import authRoutes from './routes/auth'; // 🚨 NUEVO: Asegúrate de tener este archivo creado

console.log('⚡ [2/3] Dependencias cargadas. Leyendo bóveda .env...');
dotenv.config();

const app = express();

// Middlewares Globales
app.use(cors({ origin: true, credentials: true })); 
app.use(express.json()); 

// 🚨 NUEVO: Exponer la carpeta de fotos de Multer para que el Frontend las pueda ver
app.use('/uploads', express.static(path.resolve('./uploads')));

// Rutas Oficiales de la Bitácora
app.use('/api/viajes', viajesRoutes); 
app.use('/api/auth', authRoutes); // 🚨 NUEVO: Montamos el Login/Registro

const PORT = process.env.PORT || 5001; // Mantenemos 5001 por seguridad
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bitacora_viajes';

console.log('⏳ [3/3] Conectando a la bóveda de Atlas...');

// El anclaje del Event Loop (Lo que mantiene vivo el servidor)
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Conectado exitosamente a MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor de la Bitácora corriendo en el puerto ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Error fatal conectando a MongoDB:', err);
    process.exit(1);
  });