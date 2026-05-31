import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';

export default async function auth(req: Request, res: Response, next: NextFunction) {
  // 1. Extraer el token de la cabecera "Authorization: Bearer <token>"
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Acceso denegado: No hay pase VIP' });
  }

  const token = header.split(' ')[1];

  try {
    // 2. Verificar criptográficamente que el token fue emitido por nosotros
    const payload: any = jwt.verify(token, process.env.JWT_SECRET as string);
    
    // 3. Buscar al usuario en la base de datos para confirmar que sigue existiendo
    const user = await User.findById(payload.id).select('-password');
    if (!user) return res.status(401).json({ message: 'El usuario ya no existe' });

    // 4. Inyectar el usuario en la petición para que el Controlador pueda usarlo
    (req as any).user = user;
    next(); // Dar acceso a la ruta
  } catch (err) {
    return res.status(401).json({ message: 'Pase VIP inválido o expirado' });
  }
}