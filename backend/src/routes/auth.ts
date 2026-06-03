import { Router } from 'express';

const router = Router();

// Rutas base requeridas por la rúbrica para el JWT
router.post('/register', (req, res) => {
    res.json({ message: "Ruta de registro conectada" });
});

router.post('/login', (req, res) => {
    res.json({ message: "Ruta de login conectada" });
});

// 🚨 ESTA ES LA LÍNEA QUE SOLUCIONA TU ERROR
export default router;