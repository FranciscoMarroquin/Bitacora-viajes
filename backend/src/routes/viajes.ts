import { Router } from 'express';
import { upload } from '../middleware/upload'; // Tu configuración de multer
import { crearViaje } from '../controllers/viajeController';

const router = Router();

// El string 'image' DEBE coincidir con lo que Cristian manda en su FormData
router.post('/', upload.single('image'), crearViaje); 

export default router;