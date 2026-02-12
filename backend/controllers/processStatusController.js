const ProcessStatus = require('../models/ProcessStatus');

exports.getAllStatuses = async (req, res) => {
    try {
        const statuses = await ProcessStatus.getAll();
        res.json(statuses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateStatus = async (req, res) => {
    const { process_id, update_id, status } = req.body;
    try {
        await ProcessStatus.update(process_id, update_id, status);
        res.json({ message: 'Process status updated successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
