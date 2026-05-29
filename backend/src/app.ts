import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/auth';

const app = express();

// Middlewares de seguridad nivel industrial
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10mb' })); // Permite recibir imágenes de diarios de viaje más adelante

// ==========================================
// RUTAS DE LA BITÁCORA DE VIAJES
// ==========================================
app.use('/api/auth', authRoutes);

// Exportamos la app para que index.ts pueda encenderla
export default app;