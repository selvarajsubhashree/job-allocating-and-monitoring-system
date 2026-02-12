const express = require('express');
const router = express.Router();
const jobAllocationController = require('../controllers/jobAllocationController');

router.get('/', jobAllocationController.getAllAllocations);
router.post('/', jobAllocationController.createAllocation);

module.exports = router;
