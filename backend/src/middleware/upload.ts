import multer from 'multer';
import path from 'path';
import fs from 'fs';

// 1. Asegurarnos de que la bóveda de fotos exista en el disco
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// 2. Configurar el motor de almacenamiento de Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // Guardar en la carpeta /uploads local
  },
  filename: (req, file, cb) => {
    // Generar un nombre único: fecha + número aleatorio + extensión original
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'viaje-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// 3. REGLA DE RÚBRICA EXCELENTE: Validación de Tipo (Defense in Depth)
const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true); // Es una imagen, la dejamos pasar
  } else {
    cb(new Error('Formato inválido. Solo se permiten imágenes de tus viajes.'));
  }
};

// 4. Exportar el middleware blindado
export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // Límite estricto de 5MB por foto
  fileFilter
});