const express = require('express');
const problemRouter = express.Router();

const problemGenerator = require('../middleware/problemGenerator');
const { getProblemCollection } = require('../db');

const DEFAULT_SIZE = 30;
const MIN_SIZE = 1;
const MAX_SIZE = 100;

problemRouter.get('/', async (req, res) => {
    let size = DEFAULT_SIZE;
    if (req.query.size !== undefined) {
        size = Number.parseInt(req.query.size, 10);
        if (Number.isNaN(size))
            return res.status(400).json({ error: 'size must be an integer' });
        size = Math.min(MAX_SIZE, Math.max(MIN_SIZE, size));
    }

    const problems = [];
    for (let i = 0; i < size; i++)
        problems.push(problemGenerator(''));

    try {
        const problemCollection = await getProblemCollection();
        const result = await problemCollection.insertOne({ problems });
        res.send('inserted ' + JSON.stringify(problems) + '\nid: ' + result.insertedId);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = problemRouter;
