import { Request, Response, NextFunction } from 'express';
import User from '../models/User'; // Tu modelo con bcrypt
import jwt from 'jsonwebtoken';
import { z } from 'zod';

// 🛡️ Esquema de validación Zod para el Registro
const registerSchema = z.object({
  email: z.string().email('Formato de correo inválido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  name: z.string().min(2, 'El nombre es obligatorio'),
});

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // 1. Sanitizar y validar entrada de Cristian
    const data = registerSchema.parse(req.body);
    
    // 2. Evitar viajeros duplicados
    const exists = await User.findOne({ email: data.email });
    if (exists) return res.status(409).json({ message: 'El email ya está registrado en la Bitácora' });

    // 3. Crear viajero (El hook de Mongoose hará el bcrypt silenciosamente)
    const user = await User.create(data);
    res.status(201).json({ message: 'Viajero registrado con éxito. Ya puedes iniciar sesión.' });
  } catch (err) {
    next(err); // Se va al manejador de errores global
  }
};

// 🛡️ Esquema de validación Zod para el Login
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = loginSchema.parse(req.body);
    
    // 1. Buscar al viajero
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Credenciales inválidas' });

    // 2. Verificación criptográfica con bcrypt (método de tu modelo)
    const isMatch = await (user as any).comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Credenciales inválidas' });

    // 3. Firmar el Pasaporte (JWT) con duración configurable via JWT_EXPIRES_IN del .env
    const secret = process.env.JWT_SECRET || 'secreto_desarrollo_bitacora';
    const token = jwt.sign(
      { id: user._id, role: user.role },
      secret,
      { expiresIn: (process.env.JWT_EXPIRES_IN || '1d') as any }
    );

    // 4. El contrato exacto que Cristian pidió
    res.status(200).json({
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    });
  } catch (err) {
    next(err);
  }
};
