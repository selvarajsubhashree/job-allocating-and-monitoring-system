const db = require('../config/db');

const Report = {
    getAll: async () => {
        const [rows] = await db.execute(`
            SELECT r.*, ja.priority, d.dept_name 
            FROM Report r
            JOIN Job_Allocation ja ON r.process_id = ja.process_id
            JOIN Department d ON r.dept_id = d.dept_id
        `);
        return rows;
    },
    generate: async (process_id, dept_id, generated_status, completion_status) => {
        const [result] = await db.execute(
            'INSERT INTO Report (process_id, dept_id, generated_status, completion_status) VALUES (?, ?, ?, ?)',
            [process_id, dept_id, generated_status, completion_status]
        );
        return result.insertId;
    }
};

module.exports = Report;
