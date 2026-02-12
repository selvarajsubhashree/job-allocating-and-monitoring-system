const express = require('express');
const router = express.Router();
const processStatusController = require('../controllers/processStatusController');

router.get('/', processStatusController.getAllStatuses);
router.post('/update', processStatusController.updateStatus);

module.exports = router;
