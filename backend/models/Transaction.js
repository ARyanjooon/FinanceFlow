const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    amount: { type: Number, required: true },
    date: { type: String, required: true }, // Keeping as string for simplicity to match frontend "YYYY-MM-DD" or similar, or Date object
    category: { type: String, required: true },
    type: { type: String, enum: ['income', 'expense'], required: true },
    status: { type: String, default: 'Completed' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', transactionSchema);
