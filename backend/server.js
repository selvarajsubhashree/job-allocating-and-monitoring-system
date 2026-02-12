const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const adminRoutes = require('./routes/adminRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const jobAllocationRoutes = require('./routes/jobAllocationRoutes');
const processStatusRoutes = require('./routes/processStatusRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/allocations', jobAllocationRoutes);
app.use('/api/status', processStatusRoutes);
app.use('/api/reports', reportRoutes);

app.get('/', (req, res) => {
    res.send('Manufacturing Process Allocation and Tracking System API');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
