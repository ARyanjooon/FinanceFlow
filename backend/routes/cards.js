const router = require('express').Router();
const { readDB, writeDB } = require('../utils/db');

// Get all cards
router.get('/', async (req, res) => {
    try {
        const db = await readDB();
        res.json(db.cards || []);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add card
router.post('/', async (req, res) => {
    try {
        const db = await readDB();
        const newCard = {
            id: Date.now().toString(),
            ...req.body,
            createdAt: new Date().toISOString()
        };

        if (!db.cards) db.cards = [];
        db.cards.push(newCard);

        await writeDB(db);
        res.status(201).json(newCard);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
