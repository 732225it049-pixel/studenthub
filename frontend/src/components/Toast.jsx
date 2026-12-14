
import React, { useEffect } from 'react';

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      onClose?.();
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 9999,
      padding: '14px 20px',
      borderRadius: '8px',
      color: 'white',
      background: toast.type === 'error' ? '#dc2626' : '#16a34a'
    }}>
      {toast.message}
      <button onClick={onClose} style={{ marginLeft: '15px' }}>
        X
      </button>
    </div>
  );
}
