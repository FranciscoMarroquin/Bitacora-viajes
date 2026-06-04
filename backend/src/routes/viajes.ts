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
  obtenerViaje,
  actualizarViaje,
  eliminarViaje,
} from '../controllers/viajeController';

const router = Router();

router.get('/', auth, obtenerViajes);
router.get('/:id', auth, obtenerViaje);
router.post('/', auth, upload.single('image'), crearViaje);
router.put('/:id', auth, upload.single('image'), actualizarViaje);
router.delete('/:id', auth, eliminarViaje);

export default router;