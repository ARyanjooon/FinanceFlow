import React, { useState } from 'react';
import Modal from './Modal';
import {
    MoreHorizontal,
    TrendingUp,
    ArrowUpRight,
    ArrowDownLeft,
    Plus,
    CreditCard
} from 'lucide-react';
import { motion } from 'framer-motion';
import { fetchTransactions, fetchGoals, addGoal, updateGoal } from '../api';
import { savingsGoals as mockGoals, cards } from '../data/mockData';

const Dashboard = ({ user, addToast, currency, convertAmount }) => {
    const [transactions, setTransactions] = useState([]);
    const [goals, setGoals] = useState([]);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [selectedGoal, setSelectedGoal] = useState(null);
    const [amountToAdd, setAmountToAdd] = useState('');

    React.useEffect(() => {
        fetchTransactions()
            .then(data => setTransactions(data))
            .catch(err => console.error(err));

        fetchGoals()
            .then(data => {
                // If no goals from API, use mock for demo purposes if desired, or empty
                if (data.length === 0) {
                    // Optional: Seed with mock data if empty? For now, let's start empty or use mock if we want
                    // setGoals(mockGoals); 
                    setGoals([]);
                } else {
                    setGoals(data);
                }
            })
            .catch(err => console.error(err));
    }, []);

    const handleAddGoal = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newGoal = {
            name: formData.get('name'),
            target: parseFloat(formData.get('target')),
            current: parseFloat(formData.get('current') || 0),
            color: ['#6366f1', '#10b981', '#f59e0b', '#ec4899'][Math.floor(Math.random() * 4)],
            icon: '🎯',
            deadline: formData.get('deadline')
        };

        try {
            const savedGoal = await addGoal(newGoal);
            setGoals([...goals, savedGoal]);
            setIsAddModalOpen(false);
            if (addToast) addToast('success', 'Goal Added', 'New savings goal created successfully.');
        } catch (err) {
            console.error(err);
            if (addToast) addToast('error', 'Error', 'Failed to add goal');
        }
    };

    const handleUpdateGoal = async (e) => {
        e.preventDefault();
        const amount = parseFloat(amountToAdd);
        if (!amount) return;

        try {
            const updatedGoal = await updateGoal(selectedGoal.id, { current: selectedGoal.current + amount });
            setGoals(goals.map(g => g.id === selectedGoal.id ? updatedGoal : g));
            setIsUpdateModalOpen(false);
            setAmountToAdd('');
            if (addToast) addToast('success', 'Goal Updated', `Added ${currency.symbol}${amount} to ${selectedGoal.name}`);
        } catch (err) {
            console.error(err);
            if (addToast) addToast('error', 'Error', 'Failed to update goal');
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const mainCard = cards[0]; // Display the first card as primary

    return (
        <motion.div
            className="dashboard-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Total Balance Card */}
            <motion.div className="card balance-card" variants={itemVariants}>
                <div className="card-header">
                    <span>Total Balance</span>
                    <MoreHorizontal size={20} className="more-icon" />
                </div>
                <div className="balance-amount">{currency.symbol}{convertAmount(user.balance).toLocaleString()}</div>
                <div className="balance-trend positive">
                    <TrendingUp size={16} />
                    <span>+2.5% from last month</span>
                </div>
                <div className="action-buttons">
                    <button className="action-btn primary">
                        <ArrowUpRight size={18} />
                        Send
                    </button>
                    <button className="action-btn secondary">
                        <ArrowDownLeft size={18} />
                        Request
                    </button>
                    <button className="action-btn secondary">
                        <Plus size={18} />
                        Top Up
                    </button>
                </div>
            </motion.div>

            {/* Cards Section */}
            <motion.div className="card my-cards" variants={itemVariants}>
                <div className="card-header">
                    <h3>My Cards</h3>
                    <button className="add-btn"><Plus size={16} /></button>
                </div>
                <div className={`credit-card bg-gradient-to-br ${mainCard.color}`}>
                    <div className="card-top">
                        <span>{mainCard.type}</span>
                        <CreditCard size={24} />
                    </div>
                    <div className="card-number">{mainCard.number}</div>
                    <div className="card-bottom">
                        <div className="card-holder">
                            <span>Card Holder</span>
                            <div>{mainCard.holder}</div>
                        </div>
                        <div className="card-expiry">
                            <span>Expires</span>
                            <div>{mainCard.expiry}</div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Transactions */}
            <motion.div className="card transactions-section" variants={itemVariants}>
                <div className="card-header">
                    <h3>Recent Transactions</h3>
                    <a href="#" className="see-all">See All</a>
                </div>
                <div className="transactions-list">
                    {transactions.slice(0, 5).map((tx) => (
                        <div key={tx.id || tx._id} className="transaction-item">
                            <div className="tx-icon"><TrendingUp size={20} /></div>
                            <div className="tx-details">
                                <div className="tx-name">{tx.name}</div>
                                <div className="tx-date">{tx.date} • {tx.category}</div>
                            </div>
                            <div className={`tx-amount ${tx.type}`}>
                                {tx.amount > 0 ? '+' : ''}{currency.symbol}{convertAmount(Math.abs(tx.amount)).toLocaleString()}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Savings Goals */}
            <motion.div className="card savings-section" variants={itemVariants}>
                <div className="card-header">
                    <h3>Savings Goals</h3>
                    <button className="add-btn" onClick={() => setIsAddModalOpen(true)}>
                        <Plus size={16} />
                    </button>
                </div>
                <div className="goals-list">
                    {goals.map((goal, index) => (
                        <div
                            key={goal.id || index}
                            className="goal-item clickable"
                            onClick={() => {
                                setSelectedGoal(goal);
                                setIsUpdateModalOpen(true);
                            }}
                            style={{ cursor: 'pointer' }}
                        >
                            <div className="goal-info">
                                <span className="goal-name">{goal.icon} {goal.name}</span>
                                <span className="goal-amount">{currency.symbol}{convertAmount(goal.current).toLocaleString()} / {currency.symbol}{convertAmount(goal.target).toLocaleString()}</span>
                            </div>
                            <div className="progress-bar-bg">
                                <motion.div
                                    className="progress-bar-fill"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${(goal.current / goal.target) * 100}%` }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                    style={{ backgroundColor: goal.color }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>


            {/* Add Goal Modal */}
            <Modal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                title="Add New Savings Goal"
            >
                <form className="modal-form" onSubmit={handleAddGoal}>
                    <div className="form-group">
                        <label>Goal Name</label>
                        <input type="text" name="name" placeholder="e.g. New Car" required className="styled-input" />
                    </div>
                    <div className="form-row">
                        <div className="form-group half">
                            <label>Target Amount</label>
                            <div className="input-with-icon">
                                <span className="currency-symbol">{currency.symbol}</span>
                                <input type="number" name="target" placeholder="0.00" required className="styled-input" />
                            </div>
                        </div>
                        <div className="form-group half">
                            <label>Initial Savings</label>
                            <div className="input-with-icon">
                                <span className="currency-symbol">{currency.symbol}</span>
                                <input type="number" name="current" placeholder="0.00" className="styled-input" />
                            </div>
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Target Date</label>
                        <input type="date" name="deadline" className="styled-input" />
                    </div>
                    <div className="modal-actions">
                        <button type="button" className="btn-cancel" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
                        <button type="submit" className="btn-submit">Create Goal</button>
                    </div>
                </form>
            </Modal>

            {/* Update Goal Modal */}
            <Modal
                isOpen={isUpdateModalOpen}
                onClose={() => setIsUpdateModalOpen(false)}
                title={selectedGoal ? `Add to ${selectedGoal.name}` : 'Update Goal'}
            >
                <form className="modal-form" onSubmit={handleUpdateGoal}>
                    <div className="form-group">
                        <label>Amount to Add</label>
                        <div className="input-with-icon">
                            <span className="currency-symbol">{currency.symbol}</span>
                            <input
                                type="number"
                                value={amountToAdd}
                                onChange={(e) => setAmountToAdd(e.target.value)}
                                placeholder="0.00"
                                required
                                autoFocus
                                className="styled-input"
                            />
                        </div>
                    </div>
                    <div className="modal-actions">
                        <button type="button" className="btn-cancel" onClick={() => setIsUpdateModalOpen(false)}>Cancel</button>
                        <button type="submit" className="btn-submit">Add Funds</button>
                    </div>
                </form>
            </Modal>
        </motion.div >
    );
};

export default Dashboard;
