const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Cell = sequelize.define('Cell', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  code: { type: DataTypes.STRING(10), unique: true, allowNull: false },
  type: { type: DataTypes.ENUM('carro', 'moto'), allowNull: false },
  floor: { type: DataTypes.STRING(10) },
  status: { type: DataTypes.ENUM('libre', 'ocupada'), defaultValue: 'libre' }
});

module.exports = Cell;
