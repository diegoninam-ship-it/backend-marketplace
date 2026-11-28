const bcrypt = require('bcryptjs');
const sequelize = require('./config/database');
const User = require('./models/User');
require('dotenv').config();

const ADMIN_EMAIL = 'admin@marketplace.com';
const ADMIN_PASSWORD = 'Admin123!';

const seedAdmin = async () => {
  try {
    await sequelize.authenticate();

    const existing = await User.findOne({ where: { email: ADMIN_EMAIL } });
    if (existing) {
      console.log('El usuario ADMIN ya existe, no se creó uno nuevo.');
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

    await User.create({
      nombre: 'Administrador',
      email: ADMIN_EMAIL,
      password: hashedPassword,
      role: 'ADMIN'
    });

    console.log('Usuario ADMIN creado correctamente.');
    console.log(`Email: ${ADMIN_EMAIL}`);
    console.log(`Password: ${ADMIN_PASSWORD}`);
    process.exit(0);
  } catch (error) {
    console.error('Error al crear el usuario ADMIN:', error);
    process.exit(1);
  }
};

seedAdmin();