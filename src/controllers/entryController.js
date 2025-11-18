const { Entry, Vehicle, Cell } = require('../models');

const TARIFA_POR_HORA = 3000;

exports.createEntry = async (req, res) => {
  try {
    const { plate, vehicleType, clientId, cellId, initialNotes, userId } = req.body;

    let vehicle = await Vehicle.findOne({ where: { plate } });

    if (vehicle && vehicle.status === 'dentro') {
      return res.status(400).json({ message: 'El vehículo ya se encuentra dentro.' });
    }

    if (!vehicle) {
      vehicle = await Vehicle.create({
        plate,
        vehicleType,
        clientId: clientId || null,
        status: 'dentro',
      });
    } else {
      vehicle.vehicleType = vehicleType;
      if (clientId) vehicle.clientId = clientId;
      vehicle.status = 'dentro';
      await vehicle.save();
    }

    const cell = await Cell.findByPk(cellId);
    if (!cell) return res.status(400).json({ message: 'Celda no existe.' });
    if (cell.status !== 'libre')
      return res.status(400).json({ message: 'La celda no está disponible.' });

    cell.status = 'ocupada';
    await cell.save();

    const entry = await Entry.create({
      vehicleId: vehicle.id,
      cellId: cell.id,
      userId: userId || null,
      initialNotes,
    });

    res.status(201).json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error registrando entrada' });
  }
};

exports.getRecentEntries = async (req, res) => {
  try {
    const list = await Entry.findAll({
      include: [{ model: Vehicle }, { model: Cell }],
      order: [['entryTime', 'DESC']],
      limit: 20,
    });
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error consultando entradas' });
  }
};
