import { Router } from 'express';
import auth from '../middleware/auth';
import { authorize } from '../middleware/authorize';
import {
  listarUsuarios,
  cambiarRol,
  listarTodosLosViajes,
  eliminarViajeAdmin,
} from '../controllers/adminController';

const router = Router();

// Todas las rutas de este router requieren JWT válido + rol admin
router.use(auth, authorize('admin'));

router.get('/usuarios', listarUsuarios);
router.patch('/usuarios/:id/rol', cambiarRol);
router.get('/viajes', listarTodosLosViajes);
router.delete('/viajes/:id', eliminarViajeAdmin);

export default router;
