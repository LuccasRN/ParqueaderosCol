const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Entry = require('./Entry');

const Exit = sequelize.define('Exit', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  exitTime: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  totalTimeMinutes: { type: DataTypes.INTEGER },
  amountCalculated: { type: DataTypes.DECIMAL(10,2) }
});

Entry.hasOne(Exit, { foreignKey: 'entryId' });
Exit.belongsTo(Entry, { foreignKey: 'entryId' });

module.exports = Exit;
