import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ message = 'Loading data...' }) {
  return (
    <div className="spinner-box" role="status" aria-live="polite">
      <Loader2 size={32} className="spin" style={{ color: 'var(--teal-600)' }} />
      <span style={{ fontSize: '0.93rem', fontWeight: 500 }}>{message}</span>
    </div>
  );
}
