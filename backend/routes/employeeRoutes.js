const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');

router.get('/', employeeController.getAllEmployees);
router.get('/dept/:deptId', employeeController.getEmployeesByDept);
router.post('/', employeeController.createEmployee);

module.exports = router;
