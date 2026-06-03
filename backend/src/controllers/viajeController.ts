import { Request, Response, NextFunction } from 'express';
import Viaje from '../models/Viaje';
import { z } from 'zod';

const viajeSchema = z.object({
  destination: z.string().min(1, "El destino es requerido"),
  description: z.string().min(1, "La descripción es requerida"),
  date: z.string(),
});

// Solo los campos que el usuario puede actualizar — author y role nunca se tocan
const viajeUpdateSchema = z.object({
  destination: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  date: z.string().optional(),
});

export const crearViaje = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // 1. Validar textos del FormData
    const payload = viajeSchema.parse(req.body);

    // 2. Obtener identidad del viajero (desde el token JWT)
    // 🚨 CORRECCIÓN: Usamos 'author' para coincidir con el Modelo
    const author = (req as any).user._id || (req as any).user.id;

    // 3. Capturar la foto procesada por Multer
    // 🚨 CORRECCIÓN: Usamos 'image' para coincidir con el Modelo
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;

    // 4. Guardar en MongoDB Atlas
    const nuevoViaje = await Viaje.create({
      ...payload,
      image,  // Antes tenías imageUrl
      author  // Antes tenías autor
    });

    res.status(201).json(nuevoViaje);
  } catch (err) {
    next(err); // Enviaremos los errores de Zod o Mongoose al manejador global
  }
};

// backend/src/controllers/viajeController.ts
export const obtenerViajes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Buscamos todos los viajes y extraemos los datos del viajero (autor) [cite: 739]
    const viajes = await Viaje.find()
      .populate('author', 'name email') // Solo traemos campos públicos para seguridad [cite: 613]
      .sort({ createdAt: -1 }); // Ordenamos del más reciente al más antiguo [cite: 624]
    
    res.json(viajes);
  } catch (err) {
    next(err); // Enviamos cualquier fallo al manejador de errores global [cite: 513]
  }
};

export const actualizarViaje = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const viaje = await Viaje.findById(id); // Asegúrate de que tu modelo se llame Viaje o Note
    
    if (!viaje) return res.status(404).json({ message: 'Viaje no encontrado' });

    // 🛡️ RBAC: Verificamos que el usuario sea el autor o un administrador [cite: 727]
    const user = (req as any).user;
    if (!viaje.author.equals(user._id) && user.role !== 'admin') {
      return res.status(403).json({ message: 'Acceso prohibido: No eres el dueño de esta bitácora' });
    }

    // Validar solo los campos permitidos — ignorar author, role, _id, etc.
    const updates = viajeUpdateSchema.parse(req.body);

    // Si Multer interceptó una nueva foto, actualizamos la ruta
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;

    Object.assign(viaje, updates, image ? { image } : {});
    await viaje.save();
    res.json(viaje);
  } catch (err) {
    next(err);
  }
};

export const eliminarViaje = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const viaje = await Viaje.findById(id);
    
    if (!viaje) return res.status(404).json({ message: 'Viaje no encontrado' });

    // 🛡️ RBAC: Verificamos propiedad antes de eliminar [cite: 727, 740]
    const user = (req as any).user;
    if (!viaje.author.equals(user._id) && user.role !== 'admin') {
      return res.status(403).json({ message: 'Acceso prohibido: No puedes eliminar este viaje' });
    }

    await viaje.deleteOne();
    res.status(204).send(); // 204 No Content es el estándar para un borrado exitoso [cite: 537]
  } catch (err) {
    next(err);
  }
};