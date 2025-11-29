import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Zap, Shield } from 'lucide-react';
import { plans } from '../data/mockData';

const ProPlans = ({ currency, convertAmount }) => {
    return (
        <motion.div
            className="plans-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="plans-header">
                <h2>Upgrade your Financial Life</h2>
                <p>Choose the plan that fits your needs and take control of your future.</p>
            </div>

            <div className="plans-grid">
                {plans.map((plan, index) => (
                    <motion.div
                        key={plan.id}
                        className={`plan-card ${plan.highlight ? 'highlighted' : ''}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -10 }}
                    >
                        {plan.highlight && (
                            <div className="popular-badge">
                                <Star size={14} fill="currentColor" /> Most Popular
                            </div>
                        )}

                        <div className="plan-name">{plan.name}</div>
                        <div className="plan-price">
                            <span className="currency">{currency.symbol}</span>
                            <span className="amount">{convertAmount(plan.price)}</span>
                            <span className="period">{plan.period}</span>
                        </div>
                        <p className="plan-desc">{plan.description}</p>

                        <div className="plan-features">
                            {plan.features.map((feature, i) => (
                                <div key={i} className="feature-item">
                                    <div className="check-icon">
                                        <Check size={14} />
                                    </div>
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>

                        <button className={`plan-btn ${plan.highlight ? 'primary' : 'secondary'}`}>
                            {plan.buttonText}
                        </button>
                    </motion.div>
                ))}
            </div>

            <div className="trust-badges">
                <div className="trust-item">
                    <Zap size={24} />
                    <span>Cancel Anytime</span>
                </div>
                <div className="trust-item">
                    <Shield size={24} /> // Assuming Shield is imported or available, if not I'll fix imports
                    <span>Secure Payment</span>
                </div>
            </div>
        </motion.div>
    );
};

// I need to make sure Shield is imported.
// Re-writing the import line to be safe.
export default ProPlans;
