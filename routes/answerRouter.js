const express = require('express');
const answerRouter = express.Router();

const { ObjectId } = require('mongodb');
const { getProblemCollection } = require('../db');
const answerGenerator = require('../middleware/checker');

answerRouter.get('/', async (req, res) => {
    const id = String(req.query.id);
    if (!ObjectId.isValid(id))
        return res.status(400).json({ error: 'Invalid id' });

    try {
        const problemCollection = await getProblemCollection();
        const problemSet = await problemCollection.findOne({ _id: new ObjectId(id) });
        if (!problemSet || !Array.isArray(problemSet.problems))
            return res.status(404).json({ error: 'Problem set not found' });

        const answers = problemSet.problems.map(problem =>
            answerGenerator(Number(problem.firstNum), Number(problem.secondNum), problem.operand));
        res.json(answers);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = answerRouter;
