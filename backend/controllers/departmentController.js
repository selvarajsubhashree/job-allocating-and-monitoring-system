const Department = require('../models/Department');

exports.getAllDepartments = async (req, res) => {
    try {
        const departments = await Department.getAll();
        res.json(departments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createDepartment = async (req, res) => {
    const { dept_name, dept_description, admin_id } = req.body;
    try {
        const id = await Department.create(dept_name, dept_description, admin_id);
        res.status(201).json({ id, message: 'Department created successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
