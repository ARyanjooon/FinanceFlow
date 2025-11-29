const router = require('express').Router();
const { readDB, writeDB } = require('../utils/db');

// Get all transactions
router.get('/', async (req, res) => {
    try {
        const db = await readDB();
        // Sort by date descending
        const transactions = db.transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add transaction
router.post('/', async (req, res) => {
    try {
        const db = await readDB();
        const user = db.users[0];

        if (!user) return res.status(404).json({ message: 'User not found' });

        const newTransaction = {
            id: Date.now().toString(),
            userId: user.id,
            ...req.body,
            createdAt: new Date().toISOString()
        };

        db.transactions.push(newTransaction);

        // Update user balance
        if (req.body.type === 'income') {
            user.balance = (user.balance || 0) + Number(req.body.amount);
            user.income = (user.income || 0) + Number(req.body.amount);
        } else {
            user.balance = (user.balance || 0) - Number(req.body.amount);
        }

        // Save changes
        db.users[0] = user;
        await writeDB(db);

        res.status(201).json(newTransaction);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
