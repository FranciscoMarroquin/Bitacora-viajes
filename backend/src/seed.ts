import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User';

dotenv.config();

const ADMIN_EMAIL = 'admin@bitacora.com';
const ADMIN_PASSWORD = 'Admin1234!';

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bitacora_viajes';
  await mongoose.connect(uri);

  const existe = await User.findOne({ email: ADMIN_EMAIL });

  if (existe) {
    if (existe.role !== 'admin') {
      await User.findByIdAndUpdate(existe._id, { role: 'admin' });
      console.log(`✅ Usuario existente promovido a admin: ${ADMIN_EMAIL}`);
    } else {
      console.log(`ℹ️  Admin ya existe: ${ADMIN_EMAIL}`);
    }
  } else {
    await User.create({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      name: 'Administrador',
      role: 'admin',
    });
    console.log('✅ Admin creado:');
    console.log(`   Email   : ${ADMIN_EMAIL}`);
    console.log(`   Password: ${ADMIN_PASSWORD}`);
  }

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => {
  console.error('Error en seed:', err);
  process.exit(1);
});
