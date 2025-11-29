const API_URL = 'http://localhost:5000/api';

export const fetchUser = async () => {
    const response = await fetch(`${API_URL}/users/me`);
    if (!response.ok) throw new Error('Failed to fetch user');
    return response.json();
};

export const updateUserProfile = async (userData) => {
    const response = await fetch(`${API_URL}/users/me`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to update user');
    }
    return response.json();
};

export const fetchTransactions = async () => {
    const response = await fetch(`${API_URL}/transactions`);
    if (!response.ok) throw new Error('Failed to fetch transactions');
    return response.json();
};

export const addTransaction = async (transaction) => {
    const response = await fetch(`${API_URL}/transactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(transaction)
    });
    if (!response.ok) throw new Error('Failed to add transaction');
    return response.json();
};

export const fetchGoals = async () => {
    const response = await fetch(`${API_URL}/goals`);
    if (!response.ok) throw new Error('Failed to fetch goals');
    return response.json();
};

export const addGoal = async (goal) => {
    const response = await fetch(`${API_URL}/goals`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(goal)
    });
    if (!response.ok) throw new Error('Failed to add goal');
    return response.json();
};

export const updateGoal = async (id, updates) => {
    const response = await fetch(`${API_URL}/goals/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
    });
    if (!response.ok) throw new Error('Failed to update goal');
    return response.json();
};

export const fetchCards = async () => {
    const response = await fetch(`${API_URL}/cards`);
    if (!response.ok) throw new Error('Failed to fetch cards');
    return response.json();
};

export const addCard = async (card) => {
    const response = await fetch(`${API_URL}/cards`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(card)
    });
    if (!response.ok) throw new Error('Failed to add card');
    return response.json();
};
