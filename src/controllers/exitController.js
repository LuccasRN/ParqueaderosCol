const { Entry, Exit, Vehicle, Cell } = require('../models');

const TARIFA_POR_HORA = 3000;

exports.createExit = async (req, res) => {
  try {
    const { plate } = req.body;

    const vehicle = await Vehicle.findOne({ where: { plate } });
    if (!vehicle || vehicle.status !== 'dentro') {
      return res.status(400).json({ message: 'El vehículo no tiene entrada activa.' });
    }

    const entry = await Entry.findOne({
      where: { vehicleId: vehicle.id },
      order: [['entryTime', 'DESC']],
    });
    if (!entry) {
      return res.status(400).json({ message: 'No se encontró registro de entrada.' });
    }

    const now = new Date();
    const minutos = Math.ceil((now.getTime() - entry.entryTime.getTime()) / 60000);
    const horas = Math.max(1, Math.ceil(minutos / 60));
    const monto = horas * TARIFA_POR_HORA;

    const exitReg = await Exit.create({
      entryId: entry.id,
      exitTime: now,
      totalTimeMinutes: minutos,
      amountCalculated: monto,
    });

    const cell = await Cell.findByPk(entry.cellId);
    if (cell) {
      cell.status = 'libre';
      await cell.save();
    }

    vehicle.status = 'fuera';
    await vehicle.save();

    res.json({
      exit: exitReg,
      resumen: {
        placa: vehicle.plate,
        horas,
        minutos,
        monto,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error registrando salida' });
  }
};
