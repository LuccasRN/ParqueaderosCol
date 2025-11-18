const express = require('express');
const router = express.Router();
const entryController = require('../controllers/entryController');

router.post('/', entryController.createEntry);
router.get('/recent', entryController.getRecentEntries);

module.exports = router;
