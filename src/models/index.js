const sequelize = require('../config/db');
const Client = require('./Client');
const Vehicle = require('./Vehicle');
const Cell = require('./Cell');
const User = require('./User');
const Entry = require('./Entry');
const Exit = require('./Exit');
const Payment = require('./Payment');
const Incident = require('./Incident');

module.exports = {
  sequelize,
  Client,
  Vehicle,
  Cell,
  User,
  Entry,
  Exit,
  Payment,
  Incident,
};
