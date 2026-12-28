const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const connectToDatabase = require('../models/db');

const router = express.Router();
const normalizeEmail = value => typeof value === 'string' ? value.trim().toLowerCase() : '';
const publicUser = user => ({ name: user.name, email: user.email });
const secret = () => {
    if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is required');
    return process.env.JWT_SECRET;
};

async function requireAuth(req, res, next) {
    const authorization = req.get('Authorization') || '';
    const match = authorization.match(/^Bearer (\S+)$/i);
    if (!match) return res.status(401).json({ error: 'Authentication required' });
    try {
        req.auth = jwt.verify(match[1], secret());
        return next();
    } catch {
        return res.status(401).json({ error: 'Invalid or expired token' });
    }
}

router.post('/register', async (req, res, next) => {
    try {
        const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
        const email = normalizeEmail(req.body.email);
        const password = req.body.password;
        if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json({ error: 'Enter a valid name, email and password (at least 8 characters and at most 72 bytes)' });
        }
        const db = await connectToDatabase();
        const users = db.collection('users');
        await users.createIndex({ email: 1 }, { unique: true });
        const user = { name, email, password: await bcrypt.hash(password, 12), createdAt: new Date() };
        await users.insertOne(user);
        return res.status(201).json({ message: 'User registered successfully', user: publicUser(user) });
    } catch (error) {
        if (error.code === 11000) return res.status(409).json({ error: 'Email is already registered' });
        next(error);
    }
});

router.post('/login', async (req, res, next) => {
    try {
        const email = normalizeEmail(req.body.email);
        const password = req.body.password;
        if (!email || typeof password !== 'string' || Buffer.byteLength(password, 'utf8') > 72) {
            return res.status(400).json({ error: 'Email and password are required' });
        }
        const db = await connectToDatabase();
        const user = await db.collection('users').findOne({ email });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }
        const token = jwt.sign({ sub: user._id.toString(), email: user.email }, secret(), { expiresIn: '1h' });
        res.json({ message: 'Login successful', token, user: publicUser(user), ...publicUser(user) });
    } catch (error) { next(error); }
});

router.get('/profile', requireAuth, async (req, res, next) => {
    try {
        const db = await connectToDatabase();
        const user = await db.collection('users').findOne({ email: req.auth.email });
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json(publicUser(user));
    } catch (error) { next(error); }
});

router.put('/update', requireAuth, async (req, res, next) => {
    try {
        const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
        if (!name || name.length > 100) return res.status(400).json({ error: 'A valid name is required' });
        const db = await connectToDatabase();
        const result = await db.collection('users').updateOne({ email: req.auth.email }, { $set: { name } });
        if (!result.matchedCount) return res.status(404).json({ error: 'User not found' });
        res.json({ message: 'User updated successfully', user: { name, email: req.auth.email } });
    } catch (error) { next(error); }
});

module.exports = router;
