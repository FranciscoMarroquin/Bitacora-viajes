import { Router } from 'express';
import { upload } from '../middleware/upload';
import auth from '../middleware/auth'; 
import * as viajeCtrl from '../controllers/viajeController';

const router = Router();

// 🚨 ORDEN CRÍTICO: Primero Auth, luego Multer, luego Controlador
router.post('/', auth, upload.single('image'), viajeCtrl.crearViaje);

export default router;