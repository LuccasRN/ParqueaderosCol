const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Vehicle = require('./Vehicle');
const User = require('./User');

const Incident = sequelize.define('Incident', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  dateTime: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  type: { type: DataTypes.STRING(50) },
  description: { type: DataTypes.TEXT, allowNull: false }
});

Vehicle.hasMany(Incident, { foreignKey: 'vehicleId' });
Incident.belongsTo(Vehicle, { foreignKey: 'vehicleId' });

User.hasMany(Incident, { foreignKey: 'userId' });
Incident.belongsTo(User, { foreignKey: 'userId' });

module.exports = Incident;
