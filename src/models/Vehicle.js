const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Client = require('./Client');

const Vehicle = sequelize.define('Vehicle', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  plate: { type: DataTypes.STRING(10), unique: true, allowNull: false },
  vehicleType: { type: DataTypes.ENUM('carro', 'moto', 'camioneta'), allowNull: false },
  status: { type: DataTypes.ENUM('dentro', 'fuera'), defaultValue: 'fuera' },
  notes: { type: DataTypes.TEXT }
});

Client.hasMany(Vehicle, { foreignKey: 'clientId' });
Vehicle.belongsTo(Client, { foreignKey: 'clientId' });

module.exports = Vehicle;
