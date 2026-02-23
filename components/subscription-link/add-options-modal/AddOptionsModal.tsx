'use client';

import React from 'react';
import { FiPlus, FiTrash2 } from 'react-icons/fi';
import './AddOptionsModal.scss';

interface Props {
  isOpen: boolean;
  options: string[];
  onChange: (options: string[]) => void;
  onClose: () => void;
  onSave: () => void;
}

export default function AddOptionsModal({
  isOpen,
  options,
  onChange,
  onClose,
  onSave,
}: Props) {
  const handleAdd = () => {
    onChange([...options, '']);
  };

  const handleChange = (index: number, value: string) => {
    const updated = [...options];
    updated[index] = value;
    onChange(updated);
  };

  const handleRemove = (index: number) => {
    const updated = [...options];
    updated.splice(index, 1);
    onChange(updated);
  };

  if (!isOpen) return null;

  return (
    <div className="custom-modal-backdrop">
      <div className="custom-modal">
        <h2 className="modal-title">Add options for select field</h2>

              <div className="option-input-list">
                {options.map((option, index) => (
                  <div key={index} className="option-row">
                    <label className="option-label">Option Name</label>
                    <div className="option-input-container">
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => handleChange(index, e.target.value)}
                        placeholder="Enter option name"
                        className="option-input"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemove(index)}
                        className="icon-button remove-button"
                        aria-label="Remove"
                      >
                        <FiTrash2 />
                      </button>
                    </div>

                  </div>
                ))}
                <div className="option-input-container">
                  <input
                    placeholder="Add option"
                    disabled
                    className="option-input disabled-input"
                  />
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="icon-button add-button"
                    aria-label="Add"
                  >
                    <FiPlus />
                  </button>
                </div>

              </div>

        <div className="modal-footer">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="submit-btn" onClick={onSave}>Submit</button>
        </div>
      </div>
    </div>
  );
}
