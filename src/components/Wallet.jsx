import React, { useState } from 'react';
import Modal from './Modal';
import { CreditCard, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { cards as mockCards } from '../data/mockData';
import { fetchTransactions, fetchCards, addCard } from '../api';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const Wallet = ({ addToast, currency, convertAmount }) => {
    const [myCards, setMyCards] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    React.useEffect(() => {
        fetchTransactions()
            .then(data => setTransactions(data))
            .catch(err => console.error(err));

        fetchCards()
            .then(data => {
                if (data.length === 0) {
                    setMyCards([]); // Start empty or use mockCards if desired
                } else {
                    setMyCards(data);
                }
            })
            .catch(err => console.error(err));
    }, []);

    const handleAddCard = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const type = formData.get('type');

        const newCard = {
            type: type,
            number: formData.get('number'),
            holder: formData.get('holder'),
            expiry: formData.get('expiry'),
            balance: 0,
            color: type === 'Visa' ? 'from-indigo-500 to-purple-500' :
                type === 'Mastercard' ? 'from-emerald-500 to-teal-500' :
                    'from-rose-500 to-orange-500',
            scheme: type.toLowerCase()
        };

        try {
            const savedCard = await addCard(newCard);
            setMyCards([...myCards, savedCard]);
            setIsModalOpen(false);
            if (addToast) addToast('success', 'Card Added', 'New card has been successfully linked.');
        } catch (err) {
            console.error(err);
            if (addToast) addToast('error', 'Error', 'Failed to add card');
        }
    };
    return (
        <motion.div
            className="wallet-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="wallet-header">
                <h2>My Wallet</h2>
                <button className="add-card-btn" onClick={() => setIsModalOpen(true)}>
                    <Plus size={20} />
                    <span>Add New Card</span>
                </button>
            </div>

            <div className="cards-scroll-container">
                {myCards.map((card) => (
                    <motion.div
                        key={card.id}
                        className={`credit-card-large bg-gradient-to-br ${card.color}`}
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300 }}
                    >
                        <div className="card-top">
                            <span>{card.type}</span>
                            <CreditCard size={32} />
                        </div>
                        <div className="card-number-large">{card.number}</div>
                        <div className="card-bottom">
                            <div className="card-holder">
                                <span>Card Holder</span>
                                <div>{card.holder}</div>
                            </div>
                            <div className="card-expiry">
                                <span>Expires</span>
                                <div>{card.expiry}</div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>



            <div className="card recent-activity">
                <h3>History</h3>
                <div className="activity-list">
                    {transactions.map((tx) => (
                        <div key={tx.id || tx._id} className="activity-item">
                            <div className="activity-icon">
                                {tx.type === 'income' ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                            </div>
                            <div className="activity-details">
                                <span className="activity-name">{tx.name}</span>
                                <span className="activity-date">{tx.date}</span>
                            </div>
                            <span className={`activity-amount ${tx.amount > 0 ? 'positive' : 'negative'}`}>
                                {tx.amount > 0 ? '+' : ''}{currency.symbol}{convertAmount(Math.abs(tx.amount)).toLocaleString()}
                            </span>
                        </div>
                    ))}
                </div>
            </div>


            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Add New Card"
            >
                <form className="modal-form" onSubmit={handleAddCard}>
                    <div className="form-group">
                        <label>Card Type</label>
                        <div className="type-selector">
                            <label className="radio-label">
                                <input type="radio" name="type" value="Visa" defaultChecked />
                                <span className="radio-custom">Visa</span>
                            </label>
                            <label className="radio-label">
                                <input type="radio" name="type" value="Mastercard" />
                                <span className="radio-custom">Mastercard</span>
                            </label>
                            <label className="radio-label">
                                <input type="radio" name="type" value="Amex" />
                                <span className="radio-custom">Amex</span>
                            </label>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Card Number</label>
                        <input
                            type="text"
                            name="number"
                            placeholder="**** **** **** ****"
                            required
                            className="styled-input"
                            maxLength="19"
                        />
                    </div>

                    <div className="form-group">
                        <label>Card Holder Name</label>
                        <input
                            type="text"
                            name="holder"
                            placeholder="Name on card"
                            required
                            className="styled-input"
                        />
                    </div>

                    <div className="form-group">
                        <label>Expiry Date</label>
                        <input
                            type="text"
                            name="expiry"
                            placeholder="MM/YY"
                            required
                            className="styled-input"
                            maxLength="5"
                        />
                    </div>

                    <div className="modal-actions">
                        <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>Cancel</button>
                        <button type="submit" className="btn-submit">Add Card</button>
                    </div>
                </form>
            </Modal>
        </motion.div >
    );
};

export default Wallet;
