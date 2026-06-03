import { Router } from 'express';
// 1. Importamos los controladores reales que ya validó Cristian
import { register, login } from '../controllers/authController'; 

const router = Router();

// 2. Conectamos los endpoints con la lógica real (Seguridad Activada)
router.post('/register', register); 
router.post('/login', login);

export default router;