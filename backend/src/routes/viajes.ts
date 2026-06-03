import { Router } from 'express';
import { upload } from '../middleware/upload';
import { crearViaje } from '../controllers/viajeController';
// 🚨 NUEVO: Importamos a nuestro guardia de seguridad JWT
import auth from '../middleware/auth'; 

const router = Router();

// 🚨 CORRECCIÓN: El orden de los middlewares es VITAL.
// 1. 'auth' verifica el token JWT y descubre quién es el viajero.
// 2. 'upload.single' procesa la foto y la guarda en OCI.
// 3. 'crearViaje' guarda los datos en MongoDB Atlas.
router.post('/', auth, upload.single('image'), crearViaje);

export default router;