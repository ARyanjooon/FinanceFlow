import React, { useState } from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Legend,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import { motion } from 'framer-motion';
import { fetchTransactions } from '../api';

const Analytics = ({ currency, convertAmount }) => {
    const [transactions, setTransactions] = useState([]);
    const [analyticsData, setAnalyticsData] = useState([]);
    const [spendingCategories, setSpendingCategories] = useState([]);

    React.useEffect(() => {
        fetchTransactions()
            .then(data => {
                setTransactions(data);
                processData(data);
            })
            .catch(err => console.error(err));
    }, []);

    const processData = (txs) => {
        // Process for Income vs Expense (Monthly)
        const monthlyData = {};
        txs.forEach(tx => {
            const date = new Date(tx.date);
            const month = date.toLocaleString('default', { month: 'short' });
            if (!monthlyData[month]) {
                monthlyData[month] = { name: month, income: 0, expense: 0, savings: 0 };
            }
            if (tx.type === 'income') {
                monthlyData[month].income += tx.amount;
            } else {
                monthlyData[month].expense += Math.abs(tx.amount);
            }
            monthlyData[month].savings = monthlyData[month].income - monthlyData[month].expense;
        });
        // Sort by month (simple approach, assuming current year or sorted input)
        // For now, just taking values
        setAnalyticsData(Object.values(monthlyData));

        // Process for Spending Categories
        const categoryData = {};
        txs.filter(tx => tx.type === 'expense').forEach(tx => {
            if (!categoryData[tx.category]) {
                categoryData[tx.category] = 0;
            }
            categoryData[tx.category] += Math.abs(tx.amount);
        });

        const colors = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];
        setSpendingCategories(Object.keys(categoryData).map((cat, index) => ({
            name: cat,
            value: categoryData[cat],
            color: colors[index % colors.length]
        })));
    };

    // Convert data for charts
    const convertedAnalyticsData = analyticsData.map(item => ({
        ...item,
        income: parseFloat(convertAmount(item.income)),
        expense: parseFloat(convertAmount(item.expense)),
        savings: parseFloat(convertAmount(item.savings))
    }));

    const convertedSpendingCategories = spendingCategories.map(item => ({
        ...item,
        value: parseFloat(convertAmount(item.value))
    }));
    return (
        <motion.div
            className="analytics-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="analytics-grid">
                <div className="card chart-card full-width">
                    <h3>Income vs Expense</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={convertedAnalyticsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                                    itemStyle={{ color: '#ffffffff' }}
                                    formatter={(value) => `${currency.symbol}${value.toLocaleString()}`}
                                />
                                <Area type="monotone" dataKey="income" stroke="#10b981" fillOpacity={1} fill="url(#colorIncome)" />
                                <Area type="monotone" dataKey="expense" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpense)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card chart-card">
                    <h3>Spending Breakdown</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={convertedSpendingCategories}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {spendingCategories.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                                    itemStyle={{ color: '#f8fafc' }}
                                    formatter={(value) => `${currency.symbol}${value.toLocaleString()}`}
                                />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card chart-card">
                    <h3>Monthly Savings</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={convertedAnalyticsData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="name" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip
                                    cursor={{ fill: '#334155', opacity: 0.4 }}
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                                    itemStyle={{ color: '#f8fafc' }}
                                    formatter={(value) => `${currency.symbol}${value.toLocaleString()}`}
                                />
                                <Bar dataKey="savings" fill="#6366f1" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Analytics;
