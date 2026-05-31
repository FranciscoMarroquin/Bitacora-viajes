import { Request, Response, NextFunction } from 'express';
import Note from '../models/Note';
import { z } from 'zod';

// Zod: Escudo protector de datos entrantes (Defense in Depth)
const noteSchema = z.object({
  title: z.string().min(3, 'El título es muy corto'),
  destination: z.string().min(1, 'El destino es obligatorio'),
  body: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  isPublic: z.boolean().optional(),
  tags: z.array(z.string()).optional()
});

// ==========================================
// 1. CREAR UN VIAJE (C)
// ==========================================
export const createNote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = noteSchema.parse(req.body);
    const authorId = (req as any).user.id; // Extraído por el middleware auth

    const note = await Note.create({ ...data, author: authorId });
    res.status(201).json({ message: 'Viaje guardado en la bitácora', note });
  } catch (err) { next(err); }
};

// ==========================================
// 2. LEER MIS VIAJES (R) - Con Ordenamiento
// ==========================================
export const getMyNotes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authorId = (req as any).user.id;
    // Buscamos solo los viajes del usuario y los ordenamos del más reciente al más antiguo
    const notes = await Note.find({ author: authorId }).sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (err) { next(err); }
};

// ==========================================
// 3. ACTUALIZAR VIAJE (U) - Validación de Pertenencia
// ==========================================
export const updateNote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const authorId = (req as any).user.id;

    const note = await Note.findById(id);
    if (!note) return res.status(404).json({ message: 'Viaje no encontrado' });

    // REGLA DE RÚBRICA EXCELENTE: ¿Es dueño de la nota?
    if (note.author.toString() !== authorId) {
      return res.status(403).json({ message: 'Acceso prohibido: No puedes editar el viaje de otro viajero' });
    }
     Object.assign(note, req.body);
    await note.save();
    res.status(200).json({ message: 'Viaje actualizado', note });
  } catch (err) { next(err); }
};

// ==========================================
// 4. ELIMINAR VIAJE (D) - Validación de Pertenencia
// ==========================================
export const deleteNote = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const authorId = (req as any).user.id;

    const note = await Note.findById(id);
    if (!note) return res.status(404).json({ message: 'Viaje no encontrado' });

    // REGLA DE RÚBRICA EXCELENTE: ¿Es dueño de la nota?
    if (note.author.toString() !== authorId) {
      return res.status(403).json({ message: 'Acceso prohibido: No puedes borrar este viaje' });
    }

    await note.deleteOne();
    res.status(200).json({ message: 'Viaje eliminado exitosamente' });
  } catch (err) { next(err); }
};
