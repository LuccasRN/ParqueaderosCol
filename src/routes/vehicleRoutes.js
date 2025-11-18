const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicleController');

router.get('/monthly', vehicleController.getMonthlyVehicles);
router.post('/monthly', vehicleController.createMonthlyVehicle);

module.exports = router;
