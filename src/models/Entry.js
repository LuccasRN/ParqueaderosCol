const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Vehicle = require('./Vehicle');
const Cell = require('./Cell');
const User = require('./User');

const Entry = sequelize.define('Entry', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  entryTime: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  initialNotes: { type: DataTypes.TEXT }
});

Vehicle.hasMany(Entry, { foreignKey: 'vehicleId' });
Entry.belongsTo(Vehicle, { foreignKey: 'vehicleId' });

Cell.hasMany(Entry, { foreignKey: 'cellId' });
Entry.belongsTo(Cell, { foreignKey: 'cellId' });

User.hasMany(Entry, { foreignKey: 'userId' });
Entry.belongsTo(User, { foreignKey: 'userId' });

module.exports = Entry;
