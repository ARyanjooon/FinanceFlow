import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowDownUp, Download, ChevronLeft, ChevronRight, Calendar as CalendarIcon, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { fetchTransactions } from '../api';
import { transactions as mockTransactions } from '../data/mockData'; // Fallback or initial state

const Transactions = ({ currency, convertAmount }) => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    const [filter, setFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const [dateFilter, setDateFilter] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 7;

    React.useEffect(() => {
        fetchTransactions()
            .then(data => {
                setTransactions(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    // Helper to get icon based on category (since we don't store component in DB)
    const getIconForCategory = (category) => {
        // Simple mapping, can be expanded
        return <DollarSign size={20} />;
    };

    const filteredTransactions = transactions.filter(tx => {
        const matchesFilter = filter === 'All' || tx.type === filter.toLowerCase();
        const matchesSearch = tx.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tx.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDate = !dateFilter || tx.date.includes(dateFilter); // Simple date matching for mock data
        return matchesFilter && matchesSearch && matchesDate;
    });

    // Pagination logic
    const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
    const paginatedTransactions = filteredTransactions.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    // Calculate totals
    const totalIncome = transactions
        .filter(t => t.type === 'income')
        .reduce((acc, curr) => acc + curr.amount, 0);
    const totalExpense = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, curr) => acc + Math.abs(curr.amount), 0);
    const netBalance = totalIncome - totalExpense;

    return (
        <motion.div
            className="transactions-page"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="page-header">
                <div className="header-title">
                    <h2>Transaction History</h2>
                    <p>View and manage all your financial transactions</p>
                </div>
                <button className="export-btn">
                    <Download size={18} />
                    <span>Export CSV</span>
                </button>
            </div>

            {/* Summary Cards */}
            <div className="tx-summary-grid">
                <div className="card summary-card income">
                    <div className="summary-icon">
                        <TrendingUp size={24} />
                    </div>
                    <div className="summary-info">
                        <span>Total Income</span>
                        <h3>{currency.symbol}{convertAmount(totalIncome).toLocaleString()}</h3>
                    </div>
                </div>
                <div className="card summary-card expense">
                    <div className="summary-icon">
                        <TrendingDown size={24} />
                    </div>
                    <div className="summary-info">
                        <span>Total Expenses</span>
                        <h3>{currency.symbol}{convertAmount(totalExpense).toLocaleString()}</h3>
                    </div>
                </div>
                <div className="card summary-card balance">
                    <div className="summary-icon">
                        <DollarSign size={24} />
                    </div>
                    <div className="summary-info">
                        <span>Net Balance</span>
                        <h3>{currency.symbol}{convertAmount(netBalance).toLocaleString()}</h3>
                    </div>
                </div>
            </div>

            <div className="filters-bar">
                <div className="search-input">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search by name or category..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="date-filter">
                    <CalendarIcon size={18} />
                    <input
                        type="date"
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                    />
                </div>

                <div className="filter-group">
                    <div className="filter-tabs">
                        {['All', 'Income', 'Expense'].map(type => (
                            <button
                                key={type}
                                className={`filter-tab ${filter === type ? 'active' : ''}`}
                                onClick={() => setFilter(type)}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                    <button className="icon-btn-small">
                        <Filter size={18} />
                    </button>
                    <button className="icon-btn-small">
                        <ArrowDownUp size={18} />
                    </button>
                </div>
            </div>

            <div className="transactions-table-container card">
                <table className="transactions-table">
                    <thead>
                        <tr>
                            <th>Transaction</th>
                            <th>Category</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th className="text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedTransactions.map((tx) => (
                            <tr key={tx.id}>
                                <td>
                                    <div className="tx-cell-name">
                                        <div className="tx-icon-small">{getIconForCategory(tx.category)}</div>
                                        <div>
                                            <span className="tx-name-text">{tx.name}</span>
                                            <span className="tx-cat-mobile">{tx.category}</span>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <span className="category-badge">{tx.category}</span>
                                </td>
                                <td className="text-muted">{tx.date}</td>
                                <td>
                                    <span className={`status-badge ${tx.status.toLowerCase()}`}>
                                        {tx.status}
                                    </span>
                                </td>
                                <td className={`text-right amount ${tx.type}`}>
                                    {tx.amount > 0 ? '+' : ''}{currency.symbol}{convertAmount(Math.abs(tx.amount)).toLocaleString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredTransactions.length === 0 && (
                    <div className="empty-state">
                        <p>No transactions found matching your criteria.</p>
                    </div>
                )}
            </div>

            {/* Pagination */}
            <div className="pagination-container">
                <span className="pagination-info">
                    Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredTransactions.length)} of {filteredTransactions.length} results
                </span>
                <div className="pagination-controls">
                    <button
                        className="page-btn"
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(prev => prev - 1)}
                    >
                        <ChevronLeft size={20} />
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <button
                            key={page}
                            className={`page-number ${currentPage === page ? 'active' : ''}`}
                            onClick={() => setCurrentPage(page)}
                        >
                            {page}
                        </button>
                    ))}
                    <button
                        className="page-btn"
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(prev => prev + 1)}
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default Transactions;
