import multer from 'multer';
import * as path from 'path'; // 👈 El comodín de TypeScript
import * as fs from 'fs';     // 👈 El comodín de TypeScript
import { Request } from 'express'; // 👈 El tipado estricto que exige TS

// Aseguramos que la carpeta uploads exista (Requisito OCI)
const uploadDir = path.resolve('./uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: (req: Request, file: Express.Multer.File, cb) => cb(null, uploadDir),
  filename: (req: Request, file: Express.Multer.File, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});

// Límite de 5MB por foto de viaje para la Bitácora
export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } 
});
