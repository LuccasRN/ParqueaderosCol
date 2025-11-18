const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Exit = require('./Exit');
const Client = require('./Client');
const User = require('./User');

const Payment = sequelize.define('Payment', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  paymentDate: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  amount: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  paymentMethod: { type: DataTypes.ENUM('efectivo','tarjeta','transferencia') },
  paymentType: { type: DataTypes.ENUM('mensualidad','ocasional') }
});

Exit.hasOne(Payment, { foreignKey: 'exitId' });
Payment.belongsTo(Exit, { foreignKey: 'exitId' });

Client.hasMany(Payment, { foreignKey: 'clientId' });
Payment.belongsTo(Client, { foreignKey: 'clientId' });

User.hasMany(Payment, { foreignKey: 'userId' });
Payment.belongsTo(User, { foreignKey: 'userId' });

module.exports = Payment;
