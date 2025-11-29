const router = require('express').Router();
const { readDB, writeDB } = require('../utils/db');

// Get current user
router.get('/me', async (req, res) => {
    try {
        const db = await readDB();
        // For simplicity, always return the first user or the default one
        let user = db.users[0];
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update user
router.put('/me', async (req, res) => {
    try {
        const db = await readDB();
        let user = db.users[0];

        if (!user) {
            user = { id: Date.now().toString(), ...req.body };
            db.users.push(user);
        } else {
            // Merge existing user with new data
            db.users[0] = { ...user, ...req.body };
        }

        await writeDB(db);
        res.json(db.users[0]);
    } catch (err) {
        console.error('Error updating user:', err);
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
