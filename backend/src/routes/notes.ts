import { Router } from 'express';
import * as notesCtrl from '../controllers/notesController';
import auth from '../middleware/auth'; // Nuestro guardia

const router = Router();

// Al poner el middleware aquí, TODAS las rutas debajo requieren un JWT válido
router.use(auth);

// Rutas CRUD
router.post('/', notesCtrl.createNote);         // Crear
router.get('/', notesCtrl.getMyNotes);          // Leer
router.put('/:id', notesCtrl.updateNote);       // Actualizar
router.delete('/:id', notesCtrl.deleteNote);    // Eliminar

export default router;