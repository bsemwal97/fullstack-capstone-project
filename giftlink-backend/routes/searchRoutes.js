const express = require('express');
const router = express.Router();
const connectToDatabase = require('../models/db');

// Search for gifts
router.get('/', async (req, res, next) => {
    try {
        // Task 1: Connect to MongoDB
        const db = await connectToDatabase();
        const collection = db.collection('gifts');

        // Initialize the query object
        const query = {};

        // Task 2: Add a non-empty name filter
        if (typeof req.query.name === 'string' && req.query.name.trim() !== '') {
            query.name = {
                $regex: req.query.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
                $options: 'i'
            };
        }

        // Task 3: Add other filters
        if (typeof req.query.category === 'string' && req.query.category) {
            query.category = req.query.category;
        }

        if (typeof req.query.condition === 'string' && req.query.condition) {
            query.condition = req.query.condition;
        }

        if (typeof req.query.age_years === 'string' && Number.isFinite(Number(req.query.age_years))) {
            query.age_years = {
                $lte: Number(req.query.age_years)
            };
        }

        // Task 4: Fetch filtered gifts
        const gifts = await collection.find(query).toArray();

        res.json(gifts);
    } catch (e) {
        next(e);
    }
});

module.exports = router;