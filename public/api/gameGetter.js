const express = require('express');
const gameGetter = express.Router();

const { ObjectId } = require('mongodb');
const { getProblemCollection } = require('../../db');

// Responds with an array holding the matching problem set (the shape the
// frontend in public/src/cardPopulate.js expects).
gameGetter.get('/', async (req, res) => {
    const id = String(req.query.id);
    if (!ObjectId.isValid(id))
        return res.status(400).json({ error: 'Invalid id' });

    try {
        const problemCollection = await getProblemCollection();
        const items = await problemCollection.find({ _id: new ObjectId(id) }).toArray();
        if (items.length === 0)
            return res.status(404).json({ error: 'Problem set not found' });
        res.json(items);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = gameGetter;
