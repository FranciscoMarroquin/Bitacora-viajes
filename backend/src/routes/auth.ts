//clase routes/auth.ts

import { Router } from 'express';
import { register, login } from '../controllers/authController';

const router = Router();

// ==========================================
// RUTAS PÚBLICAS DE LA BITÁCORA DE VIAJES
// ==========================================

// Endpoint para que un nuevo viajero cree su cuenta
router.post('/register', register);

// Endpoint para que un viajero obtenga su "Pase VIP" (JWT)
router.post('/login', login);

export default router;