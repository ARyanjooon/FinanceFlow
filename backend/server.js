const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const usersRouter = require('./routes/users');
const transactionsRouter = require('./routes/transactions');
const goalsRouter = require('./routes/goals');
const cardsRouter = require('./routes/cards');

app.use('/api/users', usersRouter);
app.use('/api/transactions', transactionsRouter);
app.use('/api/goals', goalsRouter);
app.use('/api/cards', cardsRouter);

app.get('/', (req, res) => {
    res.send('FinanceFlow API is running (JSON Mode)');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log('Using local JSON database');
});
