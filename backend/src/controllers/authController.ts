import { Request, Response, NextFunction } from 'express';
import User from '../models/User';
import jwt from 'jsonwebtoken';
import { z } from 'zod';

// ==========================================
// 1. REGISTRO DE VIAJEROS
// ==========================================
const registerSchema = z.object({
  email: z.string().email({ message: "Formato de correo inválido." }),
  password: z.string().min(8, { message: "La contraseña debe tener al menos 8 caracteres." }),
  name: z.string().optional(),
});

export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Zod valida la entrada; si falla, lanza un error que atraparemos más adelante
    const data = registerSchema.parse(req.body);
    
    // Verificar si el viajero ya existe en nuestra bitácora
    const exists = await User.findOne({ email: data.email });
    if (exists) {
        return res.status(400).json({ message: 'El email ya está registrado en la bitácora.' });
    }
    
    // Crear usuario (la contraseña se encripta automáticamente por tu modelo)
    const user = await User.create(data);
    
    res.status(201).json({
      message: 'Viajero registrado con éxito.',
      user: { id: user._id, email: user.email, name: user.name }
    });
  } catch (err) {
    next(err); 
  }
};

// ==========================================
// 2. LOGIN DE VIAJEROS (Generación de JWT)
// ==========================================
const loginSchema = z.object({
  email: z.string().email({ message: "Formato de correo inválido." }),
  password: z.string().min(1, { message: "La contraseña es obligatoria." }),
});

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    // Buscar al viajero por su correo
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas.' });
    }

    // Comparar contraseñas usando el método de instancia que creaste en el Modelo
    const isMatch = await (user as any).comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciales inválidas.' });
    }

   // Generar el JSON Web Token (El "Pase VIP")
    const token = jwt.sign(
      { id: user._id.toString(), role: user.role }, 
      process.env.JWT_SECRET || 'secreto_de_desarrollo',
      { expiresIn: '1h' }
    );

    res.status(200).json({
      message: 'Login exitoso.',
      token,
      user: { id: user._id, email: user.email, name: user.name }
    });
  } catch (err) {
    next(err);
  }
};