const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();


app.use(express.json());
app.use(cookieParser());


// Import routes
const authRoutes = require('./routes/authRoutes');


// Use routes
app.use('/api/auth', authRoutes);





module.exports = app;