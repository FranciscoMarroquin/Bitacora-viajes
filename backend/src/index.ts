import 'dotenv/config';
import app from './app';
import { connectDB } from './config/db';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB(); // 1. Conectamos la BD
  app.listen(PORT, () => { // 2. Levantamos Express
    console.log(`🚀 Servidor de la Bitácora despegando en el puerto ${PORT}`);
  });
};

startServer();