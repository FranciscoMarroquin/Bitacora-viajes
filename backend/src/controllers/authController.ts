import { Request, Response, NextFunction } from 'express';
import User from '../models/User';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

// ==========================================
// 1. REGISTRO DE VIAJEROS (Defense in Depth)
// ==========================================
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().optional(),
});

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = registerSchema.parse(req.body);
    
    const exists = await User.findOne({ email: data.email });
    if (exists) return res.status(400).json({ message: 'El email ya está registrado' });

    const user = await User.create({
      email: data.email,
      password: data.password,
      name: data.name
    });

    res.status(201).json({
      message: "Viajero registrado con éxito",
      user: { id: user._id, email: user.email, name: user.name }
    });
  } catch (err) {
    next(err); 
  }
};

// ==========================================
// 2. LOGIN Y GENERACIÓN DE JWT
// ==========================================
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    // 1. Buscar al viajero en MongoDB
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    // 2. Verificar la contraseña encriptada (usando el método que creaste en el Modelo)
    const isMatch = await (user as any).comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    // 3. Firmar el "Pase VIP" (JSON Web Token)
  // 3. Firmar el "Pase VIP" (JSON Web Token)
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: (process.env.JWT_EXPIRES_IN || '1h') as any } // <-- El blindaje de TypeScript
    );

    // 4. Entregar el token al cliente
    res.status(200).json({
      message: 'Login exitoso. Bienvenido a tu Bitácora.',
      token,
      user: { id: user._id, email: user.email, name: user.name }
    });
  } catch (err) {
    next(err);
  }
};

// ==========================================
// 3. REFRESH TOKEN (Esqueleto de seguridad)
// ==========================================
export const refreshToken = async (req: Request, res: Response, next: NextFunction) => {
  res.status(200).json({ message: 'Refresco de token listo' });
};