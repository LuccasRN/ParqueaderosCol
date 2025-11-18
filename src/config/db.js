const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('autos_colombia', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});

module.exports = sequelize;
