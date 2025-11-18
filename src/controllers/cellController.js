const { Cell } = require('../models');

exports.createCell = async (req, res) => {
  try {
    const { code, type, floor } = req.body;
    const existing = await Cell.findOne({ where: { code } });
    if (existing) return res.status(400).json({ message: 'Ya existe una celda con ese código.' });

    const cell = await Cell.create({ code, type, floor });
    res.status(201).json(cell);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creando celda' });
  }
};

exports.getCells = async (req, res) => {
  try {
    const cells = await Cell.findAll();
    res.json(cells);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error listando celdas' });
  }
};
