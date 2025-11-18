const { Cell, Vehicle, Payment, Entry, Exit } = require('../models');
const { Op } = require('sequelize');

exports.getSummary = async (req, res) => {
  try {
    const cellsTotal = await Cell.count();
    const cellsOcupadas = await Cell.count({ where: { status: 'ocupada' } });
    const cellsLibres = cellsTotal - cellsOcupadas;

    const vehiclesInside = await Vehicle.count({ where: { status: 'dentro' } });

    const today = new Date();
    today.setHours(0,0,0,0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const paymentsToday = await Payment.sum('amount', {
      where: {
        paymentDate: { [Op.between]: [today, tomorrow] },
      },
    });

    res.json({
      cellsTotal,
      cellsOcupadas,
      cellsLibres,
      vehiclesInside,
      paymentsToday: paymentsToday || 0,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error obteniendo resumen' });
  }
};

exports.getLastMovements = async (req, res) => {
  try {
    const entries = await Entry.findAll({
      include: [Vehicle],
      order: [['entryTime', 'DESC']],
      limit: 10,
    });

    const exits = await Exit.findAll({
      include: [{ model: Entry, include: [Vehicle] }],
      order: [['exitTime', 'DESC']],
      limit: 10,
    });

    res.json({ entries, exits });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error obteniendo movimientos' });
  }
};
