import { CreditCard, Wallet, Globe, Zap, Shield, Smartphone } from 'lucide-react';

// Helper to format dates
const formatDate = (daysAgo) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date);
};

export const userData = {
    name: 'Aryan S.',
    email: 'aryan.finance@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    plan: 'Free',
    balance: 245620.00,
    currency: '₹',
};

export const transactions = [
    { id: 1, name: 'Netflix Subscription', date: 'Today, 10:00 AM', amount: -649.00, type: 'expense', category: 'Entertainment', icon: '🎬', status: 'Completed' },
    { id: 2, name: 'Upwork Freelance', date: 'Yesterday, 2:30 PM', amount: +85000.00, type: 'income', category: 'Freelance', icon: '💻', status: 'Completed' },
    { id: 3, name: 'BigBasket Groceries', date: formatDate(2) + ', 6:15 PM', amount: -4500.00, type: 'expense', category: 'Groceries', icon: '🛒', status: 'Completed' },
    { id: 4, name: 'Gold\'s Gym', date: formatDate(3) + ', 9:00 AM', amount: -3500.00, type: 'expense', category: 'Health', icon: '💪', status: 'Completed' },
    { id: 5, name: 'Spotify Premium', date: formatDate(5) + ', 11:00 AM', amount: -119.00, type: 'expense', category: 'Entertainment', icon: '🎵', status: 'Completed' },
    { id: 6, name: 'Uber Ride', date: formatDate(6) + ', 8:45 PM', amount: -450.00, type: 'expense', category: 'Transport', icon: '🚗', status: 'Completed' },
    { id: 7, name: 'Client Payment', date: formatDate(7) + ', 10:00 AM', amount: +150000.00, type: 'income', category: 'Freelance', icon: '💼', status: 'Completed' },
    { id: 8, name: 'Electric Bill', date: formatDate(10) + ', 2:00 PM', amount: -1850.00, type: 'expense', category: 'Utilities', icon: '⚡', status: 'Completed' },
];

export const cards = [
    { id: 1, type: 'Visa', number: '**** **** **** 4289', holder: 'Aryan S.', expiry: '12/25', balance: 45000.00, color: 'from-indigo-500 to-purple-500', scheme: 'visa' },
    { id: 2, type: 'Mastercard', number: '**** **** **** 8821', holder: 'Aryan S.', expiry: '09/24', balance: 12500.50, color: 'from-emerald-500 to-teal-500', scheme: 'mastercard' },
    { id: 3, type: 'Amex', number: '**** **** **** 3005', holder: 'Aryan S.', expiry: '01/26', balance: 85000.00, color: 'from-rose-500 to-orange-500', scheme: 'amex' },
];

export const savingsGoals = [
    { id: 1, name: 'New MacBook Pro', current: 80000, target: 200000, color: '#6366f1', icon: '💻', deadline: 'Dec 2025' },
    { id: 2, name: 'Goa Vacation', current: 25000, target: 50000, color: '#10b981', icon: '🌴', deadline: 'Jun 2025' },
    { id: 3, name: 'Emergency Fund', current: 150000, target: 500000, color: '#f43f5e', icon: '🛡️', deadline: 'Always' },
    { id: 4, name: 'Tata Nexon EV', current: 200000, target: 1500000, color: '#f59e0b', icon: '🚗', deadline: 'Dec 2026' },
];

export const analyticsData = [
    { name: 'Jan', income: 85000, expense: 45000, savings: 40000 },
    { name: 'Feb', income: 92000, expense: 48000, savings: 44000 },
    { name: 'Mar', income: 88000, expense: 42000, savings: 46000 },
    { name: 'Apr', income: 105000, expense: 55000, savings: 50000 },
    { name: 'May', income: 95000, expense: 50000, savings: 45000 },
    { name: 'Jun', income: 115000, expense: 60000, savings: 55000 },
    { name: 'Jul', income: 125000, expense: 65000, savings: 60000 },
];

export const spendingCategories = [
    { name: 'Housing', value: 25000, color: '#6366f1' },
    { name: 'Food & Dining', value: 12000, color: '#10b981' },
    { name: 'Transportation', value: 5000, color: '#f59e0b' },
    { name: 'Entertainment', value: 4000, color: '#ec4899' },
    { name: 'Shopping', value: 8000, color: '#8b5cf6' },
    { name: 'Utilities', value: 3500, color: '#06b6d4' },
];

export const plans = [
    {
        id: 'free',
        name: 'Basic',
        price: 0,
        period: '/month',
        description: 'Perfect for getting started',
        features: [
            'Basic expense tracking',
            '2 Savings Goals',
            '1 Connected Wallet',
            'Standard Support'
        ],
        highlight: false,
        buttonText: 'Current Plan'
    },
    {
        id: 'pro',
        name: 'Pro',
        price: 199,
        period: '/month',
        description: 'Best for personal finance',
        features: [
            'Unlimited expense tracking',
            'Unlimited Savings Goals',
            '5 Connected Wallets',
            'Advanced Analytics',
            'Export to CSV/PDF',
            'Priority Support'
        ],
        highlight: true,
        buttonText: 'Upgrade to Pro'
    },
    {
        id: 'business',
        name: 'Business',
        price: 999,
        period: '/month',
        description: 'For freelancers & small teams',
        features: [
            'Everything in Pro',
            'Team Collaboration',
            'Invoicing & Billing',
            'Tax Preparation Reports',
            'Dedicated Account Manager',
            'API Access'
        ],
        highlight: false,
        buttonText: 'Contact Sales'
    }
];
