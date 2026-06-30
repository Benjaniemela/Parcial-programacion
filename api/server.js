const express = require('express');
const cors = require('cors');
require('dotenv').config();

console.log('Iniciando servidor...');

const sequelize = require('./config/database');
const Libro = require('./models/Libro');
const Taller = require('./models/Taller');

const librosRoutes = require('./routes/libros');
const talleresRoutes = require('./routes/talleres');

const app = express();
const PORT = process.env.PORT || 3000;

console.log('Configurando middlewares...');

app.use(cors());
app.use(express.json());

app.use('/libros', librosRoutes);
app.use('/talleres', talleresRoutes);

console.log('Sincronizando base de datos');

sequelize.sync({ alter: true })
  .then(() => {
    console.log('Base de datos sincronizada');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('Error al sincronizar BD:', err);
    process.exit(1);
  });