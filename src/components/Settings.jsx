import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Moon, Globe, LogOut } from 'lucide-react';


const Settings = ({ isDarkMode, toggleTheme, addToast, user, updateUser, currency, setCurrency }) => {
    const [isEditing, setIsEditing] = useState(false);
    const fileInputRef = React.useRef(null);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                updateUser({ avatar: reader.result });
                if (addToast) addToast('success', 'Photo Updated', 'Your profile picture has been updated.');
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCurrencyChange = (e) => {
        const code = e.target.value;
        const symbols = {
            'INR': '₹',
            'USD': '$',
            'EUR': '€',
            'GBP': '£'
        };
        setCurrency({ code, symbol: symbols[code] });
        if (addToast) addToast('success', 'Currency Updated', `Currency changed to ${code}`);
    };

    const handleEditToggle = (e) => {
        e.preventDefault();
        if (isEditing) {
            // Form is submitted via the button click for now, but ideally should be a form submit
            // We'll grab values from the inputs directly for this simple implementation
            const name = document.getElementById('nameInput').value;
            const email = document.getElementById('emailInput').value;
            const phone = document.getElementById('phoneInput').value;

            updateUser({ name, email, phone });
            if (addToast) addToast('success', 'Profile Updated', 'Your profile details have been saved.');
        }
        setIsEditing(!isEditing);
    };
    return (
        <motion.div
            className="settings-container"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="settings-header">
                <h2>Settings</h2>
                <p>Manage your account preferences</p>
            </div>

            <div className="settings-grid">
                {/* Profile Section */}
                <div className="card settings-card">
                    <div className="card-header">
                        <h3>Profile</h3>
                    </div>
                    <div className="profile-settings">
                        <div className="profile-header">
                            <div className="avatar-wrapper" onClick={() => isEditing && fileInputRef.current.click()} style={{ cursor: isEditing ? 'pointer' : 'default' }}>
                                <img src={user.avatar} alt="Profile" className="settings-avatar" />
                                {isEditing && <div className="avatar-overlay">Change</div>}
                            </div>
                            <input
                                type="file"
                                ref={fileInputRef}
                                style={{ display: 'none' }}
                                accept="image/*"
                                onChange={handleImageUpload}
                            />
                            <div className="profile-info">
                                <h4>{user.name}</h4>
                                <p>{user.email}</p>
                                <span className="badge">{user.plan} Plan</span>
                            </div>
                            <button
                                className={`edit-btn ${isEditing ? 'save-btn' : ''}`}
                                onClick={handleEditToggle}
                            >
                                {isEditing ? 'Save Changes' : 'Edit Profile'}
                            </button>
                        </div>
                        <form className="settings-form">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    id="nameInput"
                                    type="text"
                                    defaultValue={user.name}
                                    disabled={!isEditing}
                                    className={!isEditing ? 'disabled-input' : ''}
                                />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    id="emailInput"
                                    type="email"
                                    defaultValue={user.email}
                                    disabled={!isEditing}
                                    className={!isEditing ? 'disabled-input' : ''}
                                />
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <input
                                    id="phoneInput"
                                    type="tel"
                                    defaultValue={user.phone || "+91 98765 43210"}
                                    disabled={!isEditing}
                                    className={!isEditing ? 'disabled-input' : ''}
                                />
                            </div>
                        </form>
                    </div>
                </div>

                {/* Preferences */}
                <div className="card settings-card">
                    <div className="card-header">
                        <h3>Preferences</h3>
                    </div>
                    <div className="preferences-list">
                        <div className="pref-item">
                            <div className="pref-icon"><Bell size={20} /></div>
                            <div className="pref-content">
                                <span>Notifications</span>
                                <p>Receive alerts for transactions</p>
                            </div>
                            <label className="switch">
                                <input type="checkbox" defaultChecked />
                                <span className="slider round"></span>
                            </label>
                        </div>
                        <div className="pref-item">
                            <div className="pref-icon"><Moon size={20} /></div>
                            <div className="pref-content">
                                <span>Dark Mode</span>
                                <p>Toggle dark theme</p>
                            </div>
                            <label className="switch">
                                <input
                                    type="checkbox"
                                    checked={isDarkMode}
                                    onChange={toggleTheme}
                                />
                                <span className="slider round"></span>
                            </label>
                        </div>
                        <div className="pref-item">
                            <div className="pref-icon"><Globe size={20} /></div>
                            <div className="pref-content">
                                <span>Currency</span>
                                <p>Select your default currency</p>
                            </div>
                            <select
                                className="pref-select"
                                value={currency.code}
                                onChange={handleCurrencyChange}
                            >
                                <option value="INR">INR (₹)</option>
                                <option value="USD">USD ($)</option>
                                <option value="EUR">EUR (€)</option>
                                <option value="GBP">GBP (£)</option>
                            </select>
                        </div>
                        <div className="pref-item">
                            <div className="pref-icon"><Shield size={20} /></div>
                            <div className="pref-content">
                                <span>Two-Factor Auth</span>
                                <p>Add extra security</p>
                            </div>
                            <label className="switch">
                                <input type="checkbox" />
                                <span className="slider round"></span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Settings;
