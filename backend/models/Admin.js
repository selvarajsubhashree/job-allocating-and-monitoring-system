const db = require('../config/db');

const Admin = {
    findByUsername: async (username) => {
        const [rows] = await db.execute('SELECT * FROM Admin WHERE username = ?', [username]);
        return rows[0];
    },
    create: async (username, password) => {
        const [result] = await db.execute('INSERT INTO Admin (username, password) VALUES (?, ?)', [username, password]);
        return result.insertId;
    }
};

module.exports = Admin;
