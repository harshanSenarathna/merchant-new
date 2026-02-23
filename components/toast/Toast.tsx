// components/toast/Toast.tsx
'use client';

import './Toast.scss';

type ToastProps = {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
};

export default function Toast({ message, type, onClose }: ToastProps) {
  return (
    <div className={`toast ${type}`}>
      <span className="toast-icon">{type === 'success' ? '✔' : '✖'}</span>
      <span className="toast-message">{message}</span>
      <span className="toast-close" onClick={onClose}>×</span>
    </div>
  );
}
