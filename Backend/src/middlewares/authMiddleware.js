const jwt = require('jsonwebtoken');
const blacklistModel = require('../models/blacklistModel');

async function authUser(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: 'Unauthorized access' });
    }

    const isBlacklisted = await blacklistModel.findOne({ token });

    if (isBlacklisted) {
        return res.status(401).json({ message: 'Token is invalid' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }

}

module.exports = {authUser};