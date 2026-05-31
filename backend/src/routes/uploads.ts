import { Router, Request, Response } from 'express';
import { upload } from '../middleware/upload';
import auth from '../middleware/auth';

const router = Router();

// Usamos nuestro guardia JWT (auth) y nuestro guardia de archivos (upload)
router.post('/', auth, upload.single('image'), (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No se detectó ninguna imagen' });
  }

  // Devolvemos la ruta pública donde Goytia podrá buscar la imagen para mostrarla en React
  const fileUrl = `/uploads/${req.file.filename}`;
  res.status(201).json({ 
    message: 'Foto del viaje subida con éxito',
    url: fileUrl 
  });
});

export default router;