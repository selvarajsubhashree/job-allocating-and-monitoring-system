const Employee = require('../models/Employee');

exports.getAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.getAll();
        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getEmployeesByDept = async (req, res) => {
    try {
        const employees = await Employee.getByDept(req.params.deptId);
        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createEmployee = async (req, res) => {
    const { emp_name, emp_dept, emp_designation, dept_id } = req.body;
    try {
        const id = await Employee.create(emp_name, emp_dept, emp_designation, dept_id);
        res.status(201).json({ id, message: 'Employee created successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
