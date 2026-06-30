const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Taller = sequelize.define('Taller', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  nombre: {
    type: DataTypes.STRING(120),
    allowNull: false
  },
  profesor: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  duracionMeses: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  costo: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  diaHorario: {
    type: DataTypes.STRING(80),
    allowNull: false
  },
  requisitos: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'talleres',
  timestamps: false
});

module.exports = Taller;