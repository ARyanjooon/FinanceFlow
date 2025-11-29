import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';

const Toast = ({ notifications, removeNotification }) => {
    return (
        <div className="toast-container">
            <AnimatePresence>
                {notifications.map((note) => (
                    <motion.div
                        key={note.id}
                        layout
                        initial={{ opacity: 0, y: 50, scale: 0.3 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                        className={`toast-item ${note.type}`}
                    >
                        <div className="toast-icon">
                            {note.type === 'success' && <CheckCircle size={20} />}
                            {note.type === 'error' && <XCircle size={20} />}
                            {note.type === 'info' && <Info size={20} />}
                            {note.type === 'warning' && <AlertTriangle size={20} />}
                        </div>
                        <div className="toast-content">
                            <p className="toast-title">{note.title}</p>
                            {note.message && <p className="toast-message">{note.message}</p>}
                        </div>
                        <button className="toast-close" onClick={() => removeNotification(note.id)}>
                            <X size={16} />
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default Toast;
