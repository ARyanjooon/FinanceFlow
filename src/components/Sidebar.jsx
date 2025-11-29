import React, { useState } from 'react';
import { LayoutDashboard, Wallet, PieChart, Settings, LogOut, Crown, List } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const navItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { id: 'transactions', icon: List, label: 'Transactions' },
        { id: 'wallet', icon: Wallet, label: 'My Wallet' },
        { id: 'analytics', icon: PieChart, label: 'Analytics' },
        { id: 'settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <aside className="sidebar">
            <div className="logo-container">
                <div className="logo-icon">F</div>
                <span className="logo-text">FinanceFlow</span>
            </div>

            <nav className="nav-menu">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(item.id)}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                        {activeTab === item.id && (
                            <motion.div
                                layoutId="activeTab"
                                className="active-indicator"
                                initial={false}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                    </button>
                ))}
                {/* Pro Plans Link */}
                <button
                    className={`nav-item ${activeTab === 'pro' ? 'active' : ''}`}
                    onClick={() => setActiveTab('pro')}
                >
                    <Crown size={20} />
                    <span>Pro Plans</span>
                    {activeTab === 'pro' && (
                        <motion.div
                            layoutId="activeTab"
                            className="active-indicator"
                            initial={false}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                    )}
                </button>
            </nav>

            <div className="sidebar-footer">
                <div className="premium-card">
                    <p>Upgrade to Pro</p>
                    <span>Get advanced insights</span>
                    <button onClick={() => setActiveTab('pro')}>Upgrade</button>
                </div>
                <button className="nav-item logout-btn">
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
