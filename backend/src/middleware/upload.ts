// backend/src/middleware/upload.ts
import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Aseguramos que la carpeta exista para que no colapse en OCI
const uploadDir = path.resolve('./uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configuración de almacenamiento en disco [cite: 573, 574]
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});

// Límite de 5MB por foto para proteger el servidor [cite: 574]
const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } 
});

export default upload;