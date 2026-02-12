const db = require('../config/db');

const JobAllocation = {
    getAll: async () => {
        const [rows] = await db.execute(`
            SELECT ja.*, d.dept_name, e.emp_name 
            FROM Job_Allocation ja
            JOIN Department d ON ja.dept_id = d.dept_id
            JOIN Employee e ON ja.emp_id = e.emp_id
        `);
        return rows;
    },
    create: async (start_date, end_date, dept_id, priority, emp_id) => {
        const [result] = await db.execute(
            'INSERT INTO Job_Allocation (start_date, end_date, dept_id, priority, emp_id) VALUES (?, ?, ?, ?, ?)',
            [start_date, end_date, dept_id, priority, emp_id]
        );
        return result.insertId;
    }
};

module.exports = JobAllocation;
