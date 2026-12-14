import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div className={`toast ${toast.type || 'success'}`} role="alert">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {isSuccess ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
        <span style={{ fontSize: '0.92rem', fontWeight: 500 }}>{toast.message}</span>
      </div>
      <button
        onClick={onClose}
        aria-label="Dismiss notification"
        style={{
          background: 'transparent',
          border: 'none',
          color: '#ffffff',
          cursor: 'pointer',
          padding: 4,
          display: 'flex',
        }}
      >
        <X size={16} />
      </button>
    </div>
  );
}
