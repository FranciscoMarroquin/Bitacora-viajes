import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import User from '../models/User';
import Viaje from '../models/Viaje';

export const listarUsuarios = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const usuarios = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(usuarios);
  } catch (err) {
    next(err);
  }
};

export const cambiarRol = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { role } = z.object({ role: z.enum(['user', 'admin']) }).parse(req.body);

    const usuario = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-password');

    if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.json(usuario);
  } catch (err) {
    next(err);
  }
};

export const listarTodosLosViajes = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const viajes = await Viaje.find()
      .populate('author', 'name email')
      .sort({ createdAt: -1 });
    res.json(viajes);
  } catch (err) {
    next(err);
  }
};

export const eliminarViajeAdmin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const viaje = await Viaje.findByIdAndDelete(req.params.id);
    if (!viaje) return res.status(404).json({ message: 'Viaje no encontrado' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};
