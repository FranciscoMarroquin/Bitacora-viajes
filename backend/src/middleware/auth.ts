import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export default function auth(req: Request, res: Response, next: NextFunction) {
    // 1. Extraer el token de las cabeceras que envía Cristian (Frontend)
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Acceso denegado. Faltan credenciales en la Bitácora.' });
    }

    // 2. Separar la palabra "Bearer" del token real
    const token = header.split(' ')[1];

    try {
        // 3. Validar criptográficamente que el token fue firmado por tu servidor
        const secret = process.env.JWT_SECRET || 'secreto_desarrollo_bitacora';
        const payload = jwt.verify(token, secret);
        
        // 4. Inyectar los datos del usuario (autor) en la petición para que Zod y Mongoose los usen
        (req as any).user = payload; 
        
        // 5. Todo en orden, dejar pasar la petición hacia el controlador de viajes
        next();
    } catch (err) {
        // Si el token es inventado o ya expiró, bloqueamos el acceso
        return res.status(401).json({ message: 'Token inválido o expirado. Vuelve a iniciar sesión.' });
    }
}