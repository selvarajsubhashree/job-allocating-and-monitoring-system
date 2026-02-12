const JobAllocation = require('../models/JobAllocation');

exports.getAllAllocations = async (req, res) => {
    try {
        const allocations = await JobAllocation.getAll();
        res.json(allocations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createAllocation = async (req, res) => {
    const { start_date, end_date, dept_id, priority, emp_id } = req.body;
    try {
        const id = await JobAllocation.create(start_date, end_date, dept_id, priority, emp_id);
        res.status(201).json({ id, message: 'Job allocated successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
