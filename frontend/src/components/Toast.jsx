
import React, { useEffect } from 'react';

function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      if (onClose) onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 9999,
        padding: '14px 20px',
        borderRadius: '8px',
        color: '#fff',
        backgroundColor: type === 'error' ? '#dc2626' : '#16a34a',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
        maxWidth: '350px'
      }}
    >
      {message}
      <button
        onClick={onClose}
        style={{
          marginLeft: '15px',
          color: '#fff',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer'
        }}
      >
        ×
      </button>
    </div>
  );
}

export default Toast;
