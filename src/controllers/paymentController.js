const { Payment, Client } = require('../models');

exports.createMonthlyPayment = async (req, res) => {
  try {
    const { clientName, plate, month, amount, method, userId } = req.body;

    let client = await Client.findOne({ where: { name: clientName } });
    if (!client) {
      client = await Client.create({
        name: clientName,
        clientType: 'mensual',
      });
    }

    const payment = await Payment.create({
      clientId: client.id,
      amount,
      paymentMethod: method,
      paymentType: 'mensualidad',
      userId: userId || null,
    });

    res.status(201).json({ payment, client, plate, month });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error registrando pago mensual' });
  }
};

exports.getPayments = async (req, res) => {
  try {
    const list = await Payment.findAll({
      include: [{ model: Client }],
      order: [['paymentDate', 'DESC']],
    });
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error listando pagos' });
  }
};
