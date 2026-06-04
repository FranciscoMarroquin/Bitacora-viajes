console.log('⚡ [1/3] Iniciando lectura del Archivo Maestro...');
import express, { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import path from 'path';

// Importamos la aduana y rutas de la Bitácora de Viajes
import viajesRoutes from './routes/viajes';
import authRoutes from './routes/auth'; // 🚨 NUEVO: Asegúrate de tener este archivo creado

console.log('⚡ [2/3] Dependencias cargadas. Leyendo bóveda .env...');
dotenv.config();

const app = express();

// Middlewares Globales
// crossOriginResourcePolicy:'same-origin' (default de Helmet) bloquea imágenes
// cuando el frontend corre en un origen distinto al backend.
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Servir archivos subidos por Multer — accesibles cross-origin para el frontend
app.use('/uploads', express.static(path.resolve('./uploads')));

// Rutas Oficiales de la Bitácora
app.use('/api/viajes', viajesRoutes); 
app.use('/api/auth', authRoutes); // 🚨 NUEVO: Montamos el Login/Registro

const PORT = process.env.PORT || 5000;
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

// Manejador de errores global — debe ir después de todas las rutas
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  // Errores de validación Zod
  if (err?.name === 'ZodError') {
    return res.status(400).json({
      message: 'Datos inválidos',
      errors: err.errors.map((e: any) => ({ field: e.path.join('.'), message: e.message }))
    });
  }
  // Errores de Mongoose (ID inválido, duplicado, etc.)
  if (err?.name === 'CastError') {
    return res.status(400).json({ message: 'ID inválido' });
  }
  if (err?.code === 11000) {
    return res.status(409).json({ message: 'El recurso ya existe' });
  }
  // Error genérico
  const status = err?.status || err?.statusCode || 500;
  const message = err?.message || 'Error interno del servidor';
  console.error('❌ Error no manejado:', err);
  res.status(status).json({ message });
});