import { Request, Response, NextFunction } from 'express';
import Viaje from '../models/Viaje';
import { z } from 'zod';

const viajeSchema = z.object({
  destination: z.string().min(1, "El destino es requerido"),
  description: z.string().min(1, "La descripción es requerida"),
  date: z.string(), 
});

export const crearViaje = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // 1. Validar textos del FormData
    const payload = viajeSchema.parse(req.body);

    // 2. Obtener identidad del viajero (desde el token JWT)
    const autor = (req as any).user._id || (req as any).user.id;

    // 3. Capturar la foto procesada por Multer
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

    // 4. Guardar en MongoDB
    const nuevoViaje = await Viaje.create({
      ...payload,
      imageUrl,
      autor
    });

    res.status(201).json(nuevoViaje);
  } catch (err) {
    next(err);
  }
};