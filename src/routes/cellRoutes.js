const express = require('express');
const router = express.Router();
const cellController = require('../controllers/cellController');

router.get('/', cellController.getCells);
router.post('/', cellController.createCell);

module.exports = router;
