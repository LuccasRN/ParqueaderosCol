const { Vehicle, Client } = require('../models');

exports.createMonthlyVehicle = async (req, res) => {
  try {
    const { plate, vehicleType, clientName, phone } = req.body;

    let client = null;
    if (clientName) {
      client = await Client.findOne({ where: { name: clientName } });
      if (!client) {
        client = await Client.create({
          name: clientName,
          phone,
          clientType: 'mensual',
        });
      }
    }

    const existing = await Vehicle.findOne({ where: { plate } });
    if (existing) return res.status(400).json({ message: 'Ya existe un vehículo con esa placa.' });

    const vehicle = await Vehicle.create({
      plate,
      vehicleType,
      clientId: client ? client.id : null,
      status: 'fuera',
    });

    res.status(201).json({ vehicle, client });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error registrando vehículo mensual' });
  }
};

exports.getMonthlyVehicles = async (req, res) => {
  try {
    const list = await Vehicle.findAll({
      include: [{ model: Client }],
    });
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error listando vehículos' });
  }
};
