const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const admin = await Admin.findByUsername(username);
        if (!admin || admin.password !== password) { // In production, use bcrypt.compare
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: admin.admin_id, role: 'admin' }, 'your_jwt_secret', { expiresIn: '1h' });
        res.json({ token, admin: { id: admin.admin_id, username: admin.username } });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
