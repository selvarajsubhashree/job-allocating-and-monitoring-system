const Report = require('../models/Report');

exports.getAllReports = async (req, res) => {
    try {
        const reports = await Report.getAll();
        res.json(reports);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.generateReport = async (req, res) => {
    const { process_id, dept_id, generated_status, completion_status } = req.body;
    try {
        const id = await Report.generate(process_id, dept_id, generated_status, completion_status);
        res.status(201).json({ id, message: 'Report generated successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
