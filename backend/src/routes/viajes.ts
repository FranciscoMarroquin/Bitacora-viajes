// backend/src/routes/viajes.ts
import { Router } from 'express';
// 1. Importamos el guardia de seguridad (Middleware JWT) [cite: 734]
import auth from '../middleware/auth'; 
// 2. Importamos la configuración de Multer (Manejo de archivos) [cite: 740, 745]
import upload from '../middleware/upload'; 
// 3. Importamos la lógica de negocio real [cite: 738, 739]
import { 
  crearViaje, 
  obtenerViajes, 
  actualizarViaje, 
  eliminarViaje 
} from '../controllers/viajeController';

const router = Router();

// 🛡️ BÓVEDA ACTIVADA: Todas las rutas requieren el Token JWT válido en los Headers

// GET: Leer todos los viajes (Popula el nombre del viajero para el Dashboard) [cite: 739]
router.get('/', auth, obtenerViajes);

// POST: Crear un nuevo viaje (Intercepta FormData con la foto bajo el campo 'image') [cite: 740]
router.post('/', auth, upload.single('image'), crearViaje);

// PUT: Actualizar un viaje existente (Recibe ID por parámetro, valida propiedad en controlador) [cite: 739]
router.put('/:id', auth, upload.single('image'), actualizarViaje);

// DELETE: Eliminar un viaje (Recibe ID por parámetro, valida propiedad en controlador) [cite: 739]
router.delete('/:id', auth, eliminarViaje);

export default router;