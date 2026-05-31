import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path'; // <-- NUEVO IMPORT
import authRoutes from './routes/auth';
import notesRoutes from './routes/notes';
import uploadsRoutes from './routes/uploads'; // <-- NUEVO IMPORT

const app = express();

app.use(helmet({ crossOriginResourcePolicy: false })); // Ajuste de seguridad para permitir ver imágenes
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10mb' }));

// ==========================================
// SERVIDOR DE ARCHIVOS ESTÁTICOS (FOTOS)
// ==========================================
// Esto expone la carpeta local "uploads" a internet
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// ==========================================
// RUTAS DE LA BITÁCORA DE VIAJES
// ==========================================
app.use('/api/auth', authRoutes); 
app.use('/api/notes', notesRoutes); 
app.use('/api/uploads', uploadsRoutes); // <-- NUEVA PUERTA CONECTADA

export default app;