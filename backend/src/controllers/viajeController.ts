import { Request, Response, NextFunction } from 'express';
import Viaje from '../models/Viaje';
import { z } from 'zod';

const viajeSchema = z.object({
  destination: z.string().min(1, 'El destino es requerido'),
  description: z.string().min(1, 'La descripción es requerida'),
  date: z.string(),
});

const viajeUpdateSchema = z.object({
  destination: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  date: z.string().optional(),
});

// El JWT se firma con { id } (no _id). Esta función resuelve
// ambas variantes para que el controlador sea resistente a cambios del payload.
const getUserId = (req: Request): string => {
  const user = (req as any).user;
  return user._id ?? user.id;
};

export const crearViaje = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payload = viajeSchema.parse(req.body);
    const author = getUserId(req);
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;

    const nuevoViaje = await Viaje.create({ ...payload, image, author });
    res.status(201).json(nuevoViaje);
  } catch (err) {
    next(err);
  }
};

// Retorna solo los viajes del usuario autenticado.
// BUG ANTERIOR: Viaje.find() sin filtro devolvía todos los viajes de la BD.
export const obtenerViajes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = getUserId(req);
    const viajes = await Viaje.find({ author: userId })
      .populate('author', 'name email')
      .sort({ createdAt: -1 });
    res.json(viajes);
  } catch (err) {
    next(err);
  }
};

export const obtenerViaje = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = getUserId(req);
    const viaje = await Viaje.findById(req.params.id);

    if (!viaje) return res.status(404).json({ message: 'Viaje no encontrado' });

    const user = (req as any).user;
    if (!viaje.author.equals(userId) && user.role !== 'admin') {
      return res.status(403).json({ message: 'Acceso prohibido' });
    }

    await viaje.populate('author', 'name email');
    res.json(viaje);
  } catch (err) {
    next(err);
  }
};

export const actualizarViaje = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const viaje = await Viaje.findById(req.params.id);
    if (!viaje) return res.status(404).json({ message: 'Viaje no encontrado' });

    const user = (req as any).user;
    const userId = getUserId(req);
    // BUG ANTERIOR: user._id era undefined porque el JWT contiene 'id', no '_id'.
    if (!viaje.author.equals(userId) && user.role !== 'admin') {
      return res.status(403).json({ message: 'Acceso prohibido: No eres el dueño de esta bitácora' });
    }

    const updates = viajeUpdateSchema.parse(req.body);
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
    const viaje = await Viaje.findById(req.params.id);
    if (!viaje) return res.status(404).json({ message: 'Viaje no encontrado' });

    const user = (req as any).user;
    const userId = getUserId(req);
    // BUG ANTERIOR: user._id era undefined porque el JWT contiene 'id', no '_id'.
    if (!viaje.author.equals(userId) && user.role !== 'admin') {
      return res.status(403).json({ message: 'Acceso prohibido: No puedes eliminar este viaje' });
    }

    await viaje.deleteOne();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
