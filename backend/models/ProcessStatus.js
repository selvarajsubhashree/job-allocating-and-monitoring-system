const db = require('../config/db');

const ProcessStatus = {
    getAll: async () => {
        const [rows] = await db.execute('SELECT * FROM Process_Status');
        return rows;
    },
    getByProcess: async (process_id) => {
        const [rows] = await db.execute('SELECT * FROM Process_Status WHERE process_id = ?', [process_id]);
        return rows;
    },
    update: async (process_id, update_id, status) => {
        const [result] = await db.execute(
            'INSERT INTO Process_Status (process_id, update_id, status) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE status = ?, update_id = ?',
            [process_id, update_id, status, status, update_id]
        );
        return result;
    }
};

module.exports = ProcessStatus;
