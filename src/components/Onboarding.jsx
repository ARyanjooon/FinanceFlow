import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, ArrowRight, DollarSign, Target, Wallet } from 'lucide-react';

const Onboarding = ({ onComplete, updateUser, setCurrency }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        currency: 'INR',
        balance: '',
        income: '',
        goal: 'save',
        budget: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCurrencySelect = (code) => {
        setFormData({ ...formData, currency: code });
    };

    const handleGoalSelect = (goal) => {
        setFormData({ ...formData, goal });
    };

    const handleNext = (e) => {
        e.preventDefault();
        if (step < 3) {
            setStep(step + 1);
        } else {
            handleSubmit();
        }
    };

    const handleSubmit = () => {
        const symbols = {
            'INR': '₹',
            'USD': '$',
            'EUR': '€',
            'GBP': '£'
        };

        updateUser({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            balance: parseFloat(formData.balance) || 0,
            income: parseFloat(formData.income) || 0,
            budget: parseFloat(formData.budget) || 0,
            financialGoal: formData.goal,
            currency: {
                code: formData.currency,
                symbol: symbols[formData.currency]
            }
        });

        // Update currency globally
        setCurrency({ code: formData.currency, symbol: symbols[formData.currency] });

        onComplete();
    };

    return (
        <div className="onboarding-container">
            <motion.div
                className="onboarding-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <div className="onboarding-header">
                    <h2>
                        {step === 1 && "Tell us about yourself"}
                        {step === 2 && "Your Financial Status"}
                        {step === 3 && "Set Your Goals"}
                    </h2>
                    <p>
                        {step === 1 && "Let's personalize your experience"}
                        {step === 2 && "Where do you stand currently?"}
                        {step === 3 && "What do you want to achieve?"}
                    </p>
                    <div className="step-indicator">
                        <div className={`step-dot ${step >= 1 ? 'active' : ''}`}></div>
                        <div className={`step-dot ${step >= 2 ? 'active' : ''}`}></div>
                        <div className={`step-dot ${step >= 3 ? 'active' : ''}`}></div>
                    </div>
                </div>

                <form onSubmit={handleNext} className="onboarding-form">
                    {step === 1 ? (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <div className="form-group">
                                <label>Full Name</label>
                                <div className="input-with-icon">
                                    <User size={18} className="input-icon" />
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="John Doe"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="styled-input"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <div className="input-with-icon">
                                    <Mail size={18} className="input-icon" />
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="john@example.com"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="styled-input"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Phone Number</label>
                                <div className="input-with-icon">
                                    <Phone size={18} className="input-icon" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="+1 234 567 8900"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="styled-input"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ) : step === 2 ? (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <div className="form-group">
                                <label>Current Account Balance</label>
                                <div className="input-with-icon">
                                    <DollarSign size={18} className="input-icon" />
                                    <input
                                        type="number"
                                        name="balance"
                                        placeholder="0.00"
                                        value={formData.balance}
                                        onChange={handleChange}
                                        className="styled-input"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Monthly Income Source</label>
                                <div className="input-with-icon">
                                    <Wallet size={18} className="input-icon" />
                                    <input
                                        type="number"
                                        name="income"
                                        placeholder="0.00"
                                        value={formData.income}
                                        onChange={handleChange}
                                        className="styled-input"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <div className="form-group">
                                <label>Primary Currency</label>
                                <div className="currency-grid">
                                    {['INR', 'USD', 'EUR', 'GBP'].map(curr => (
                                        <div
                                            key={curr}
                                            className={`currency-option ${formData.currency === curr ? 'selected' : ''}`}
                                            onClick={() => handleCurrencySelect(curr)}
                                        >
                                            {curr}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Main Financial Goal</label>
                                <div className="goal-grid">
                                    <div
                                        className={`goal-option ${formData.goal === 'save' ? 'selected' : ''}`}
                                        onClick={() => handleGoalSelect('save')}
                                    >
                                        <Target size={20} />
                                        <span>Save More</span>
                                    </div>
                                    <div
                                        className={`goal-option ${formData.goal === 'track' ? 'selected' : ''}`}
                                        onClick={() => handleGoalSelect('track')}
                                    >
                                        <Wallet size={20} />
                                        <span>Track Expenses</span>
                                    </div>
                                    <div
                                        className={`goal-option ${formData.goal === 'invest' ? 'selected' : ''}`}
                                        onClick={() => handleGoalSelect('invest')}
                                    >
                                        <DollarSign size={20} />
                                        <span>Invest Wisely</span>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Monthly Budget Goal</label>
                                <div className="input-with-icon">
                                    <DollarSign size={18} className="input-icon" />
                                    <input
                                        type="number"
                                        name="budget"
                                        placeholder="50000"
                                        value={formData.budget}
                                        onChange={handleChange}
                                        className="styled-input"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    <motion.button
                        type="submit"
                        className="submit-btn"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        {step < 3 ? 'Next Step' : 'Get Started'} <ArrowRight size={18} />
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
};

export default Onboarding;
