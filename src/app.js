const express = require('express');

const app = express();
app.use(express.json());
// Import routes
const authRoutes = require('./routes/authRoutes');


// Use routes
app.use('/api/auth', authRoutes);




module.exports = app;