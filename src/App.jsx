import { useState, useEffect } from 'react';
import { Search, Bell, Plus, Calendar, Tag, FileText, DollarSign } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Analytics from './components/Analytics';
import Wallet from './components/Wallet';
import Settings from './components/Settings';
import ProPlans from './components/ProPlans';
import Transactions from './components/Transactions';
import Modal from './components/Modal';
import Toast from './components/Toast';
import Welcome from './components/Welcome';
import Onboarding from './components/Onboarding';
import { userData } from './data/mockData';
import { fetchUser, updateUserProfile, addTransaction } from './api';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [introStep, setIntroStep] = useState('welcome'); // 'welcome', 'onboarding', 'complete'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const [isDarkMode, setIsDarkMode] = useState(true);

  const [user, setUser] = useState(userData);

  const [currency, setCurrency] = useState({ code: 'INR', symbol: '₹' });
  const [exchangeRates, setExchangeRates] = useState({ INR: 1 });

  useEffect(() => {
    // Fetch Exchange Rates
    fetch('https://api.exchangerate-api.com/v4/latest/INR')
      .then(res => res.json())
      .then(data => {
        setExchangeRates(data.rates);
      })
      .catch(err => console.error('Failed to fetch rates', err));

    // Fetch User Data from Backend
    fetchUser()
      .then(data => {
        setUser(data);
        if (data.currency) {
          setCurrency(data.currency);
        }
        // If user has a name other than default 'User', assume onboarding is done
        if (data.name && data.name !== 'User') {
          setIntroStep('complete');
        }
      })
      .catch(err => console.error('Failed to fetch user', err));
  }, []);

  const convertAmount = (amount) => {
    if (!amount) return 0;
    const rate = exchangeRates[currency.code] || 1;
    return (amount * rate).toFixed(2);
  };

  const updateUser = async (newData) => {
    try {
      const updatedUser = await updateUserProfile(newData);
      setUser(updatedUser);
      if (updatedUser.currency) {
        setCurrency(updatedUser.currency);
      }
    } catch (err) {
      console.error('Failed to update user', err);
      addToast('error', 'Update Failed', err.message);
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle('light-mode');
  };

  const addToast = (type, title, message) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => removeToast(id), 5000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} addToast={addToast} currency={currency} convertAmount={convertAmount} />;
      case 'transactions':
        return <Transactions currency={currency} convertAmount={convertAmount} />;
      case 'wallet':
        return <Wallet addToast={addToast} currency={currency} convertAmount={convertAmount} />;
      case 'analytics':
        return <Analytics currency={currency} convertAmount={convertAmount} />;
      case 'settings':
        return <Settings
          isDarkMode={isDarkMode}
          toggleTheme={toggleTheme}
          addToast={addToast}
          user={user}
          updateUser={updateUser}
          currency={currency}
          setCurrency={setCurrency}
        />;
      case 'pro':
        return <ProPlans currency={currency} convertAmount={convertAmount} />;
      default:
        return <Dashboard currency={currency} convertAmount={convertAmount} />;
    }
  };

  return (
    <div className="app-container">
      {introStep === 'welcome' && <Welcome onGetStarted={() => setIntroStep('onboarding')} />}
      {introStep === 'onboarding' && (
        <Onboarding
          updateUser={updateUser}
          setCurrency={setCurrency}
          onComplete={() => setIntroStep('complete')}
        />
      )}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <Toast notifications={toasts} removeNotification={removeToast} />

      <main className="main-content">
        {/* Header */}
        <header className="top-header">
          <div className="header-left">
            <h1>Welcome back, {user.name.split(' ')[0]}! 👋</h1>
            <p>Here's what's happening with your finance today.</p>
          </div>
          <div className="header-right">
            <div className="search-bar">
              <Search size={18} />
              <input type="text" placeholder="Search transactions..." />
            </div>

            <button className="action-btn primary small" onClick={() => setIsModalOpen(true)}>
              <Plus size={18} />
              <span>Add New</span>
            </button>

            <div className="notification-wrapper">
              <button
                className="icon-btn"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <Bell size={20} />
                <span className="notification-dot"></span>
              </button>
              {notificationsOpen && (
                <div className="notifications-dropdown card">
                  <div className="dropdown-header">
                    <h4>Notifications</h4>
                    <span className="text-muted">Mark all as read</span>
                  </div>
                  <div className="dropdown-list">
                    <div className="dropdown-item unread">
                      <div className="item-icon success">💰</div>
                      <div className="item-content">
                        <p>Payment received from Upwork</p>
                        <span>2 mins ago</span>
                      </div>
                    </div>
                    <div className="dropdown-item">
                      <div className="item-icon warning">⚠️</div>
                      <div className="item-content">
                        <p>Subscription renewing soon</p>
                        <span>1 hour ago</span>
                      </div>
                    </div>
                    <div className="dropdown-item">
                      <div className="item-icon info">📊</div>
                      <div className="item-content">
                        <p>Weekly spending report is ready</p>
                        <span>Yesterday</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="profile-pic" onClick={() => setActiveTab('settings')}>
              <img src={user.avatar} alt="Profile" />
            </div>
          </div>
        </header>

        {renderContent()}
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Transaction"
      >
        <form className="modal-form" onSubmit={async (e) => {
          e.preventDefault();
          const formData = new FormData(e.target);
          const newTx = {
            name: formData.get('description') || 'Transaction', // Using description as name for now
            amount: parseFloat(formData.get('amount')),
            date: formData.get('date'),
            category: formData.get('category'),
            type: formData.get('type') === 'Income' ? 'income' : 'expense', // Adjusting for radio value
            status: 'Completed'
          };

          // Handle radio button value manually if needed, but assuming standard form behavior
          // Actually, let's get type correctly
          const type = e.target.querySelector('input[name="type"]:checked').nextElementSibling.textContent.toLowerCase();
          newTx.type = type;

          try {
            await addTransaction(newTx);
            setIsModalOpen(false);
            addToast('success', 'Transaction Added', 'Your transaction has been successfully recorded.');
            // Refresh user data to update balance
            const updatedUser = await fetchUser();
            setUser(updatedUser);
          } catch (err) {
            console.error('Failed to add transaction', err);
            addToast('error', 'Error', 'Failed to add transaction');
          }
        }}>
          <div className="form-group">
            <label>Transaction Type</label>
            <div className="type-selector">
              <label className="radio-label">
                <input type="radio" name="type" value="expense" defaultChecked />
                <span className="radio-custom expense">Expense</span>
              </label>
              <label className="radio-label">
                <input type="radio" name="type" value="income" />
                <span className="radio-custom income">Income</span>
              </label>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group half">
              <label>Amount</label>
              <div className="input-with-icon">
                <span className="currency-symbol">{currency.symbol}</span>
                <input type="number" name="amount" placeholder="0.00" className="styled-input" required />
              </div>
            </div>

            <div className="form-group half">
              <label>Date</label>
              <div className="input-with-icon">
                <Calendar size={18} className="input-icon" />
                <input type="date" name="date" className="styled-input" required />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>Category</label>
            <div className="input-with-icon">
              <Tag size={18} className="input-icon" />
              <select name="category" className="styled-input">
                <option>Food & Dining</option>
                <option>Transportation</option>
                <option>Entertainment</option>
                <option>Shopping</option>
                <option>Utilities</option>
                <option>Freelance</option>
                <option>Health</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <div className="input-with-icon">
              <FileText size={18} className="input-icon" />
              <input type="text" name="description" placeholder="What was this for?" className="styled-input" required />
            </div>
          </div>

          <div className="modal-actions">
            <button className="btn-cancel" onClick={() => setIsModalOpen(false)}>Cancel</button>
            <button className="btn-submit">Add Transaction</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default App;
