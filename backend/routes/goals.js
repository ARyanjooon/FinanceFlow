const router = require('express').Router();
const { readDB, writeDB } = require('../utils/db');

// Get all goals
router.get('/', async (req, res) => {
    try {
        const db = await readDB();
        res.json(db.goals || []);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add goal
router.post('/', async (req, res) => {
    try {
        const db = await readDB();
        const newGoal = {
            id: Date.now().toString(),
            ...req.body,
            createdAt: new Date().toISOString()
        };

        if (!db.goals) db.goals = [];
        db.goals.push(newGoal);

        await writeDB(db);
        res.status(201).json(newGoal);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update goal (e.g., adding funds)
router.put('/:id', async (req, res) => {
    try {
        const db = await readDB();
        const index = db.goals.findIndex(g => g.id === req.params.id);

        if (index === -1) return res.status(404).json({ message: 'Goal not found' });

        db.goals[index] = { ...db.goals[index], ...req.body };

        await writeDB(db);
        res.json(db.goals[index]);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
