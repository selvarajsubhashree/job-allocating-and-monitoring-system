const db = require('../config/db');

const Department = {
    getAll: async () => {
        const [rows] = await db.execute('SELECT * FROM Department');
        return rows;
    },
    create: async (dept_name, dept_description, admin_id) => {
        const [result] = await db.execute(
            'INSERT INTO Department (dept_name, dept_description, admin_id) VALUES (?, ?, ?)',
            [dept_name, dept_description, admin_id]
        );
        return result.insertId;
    }
};

module.exports = Department;
