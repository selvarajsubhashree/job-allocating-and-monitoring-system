const db = require('../config/db');

const Employee = {
    getAll: async () => {
        const [rows] = await db.execute('SELECT * FROM Employee');
        return rows;
    },
    getByDept: async (dept_id) => {
        const [rows] = await db.execute('SELECT * FROM Employee WHERE dept_id = ?', [dept_id]);
        return rows;
    },
    create: async (emp_name, emp_dept, emp_designation, dept_id) => {
        const [result] = await db.execute(
            'INSERT INTO Employee (emp_name, emp_dept, emp_designation, dept_id) VALUES (?, ?, ?, ?)',
            [emp_name, emp_dept, emp_designation, dept_id]
        );
        return result.insertId;
    }
};

module.exports = Employee;
