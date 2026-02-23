import React from 'react';
import './Modal.scss';

interface EditModalProps {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  onSave: () => void;
  saveLabel?: string;
  className?: string;
}

export default function EditModal({ title, children, onClose, onSave, saveLabel = "Save", className }: EditModalProps) {
  return (
    <div className="modal-overlay">
      <div className={`modal ${className}`}>
        <h3>{title}</h3>
        {children}
        <div className="modal-actions">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="save-btn" onClick={onSave}>
            {saveLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
