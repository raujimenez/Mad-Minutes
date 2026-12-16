const path = require('path');
const express = require('express');
const gameRouter = express.Router();

gameRouter.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/html/index.html'));
});

module.exports = gameRouter;
