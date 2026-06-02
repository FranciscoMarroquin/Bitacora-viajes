import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Aseguramos que la carpeta uploads exista (Requisito OCI)
const uploadDir = path.resolve('./uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});

// Límite de 5MB por foto de viaje
export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } 
});