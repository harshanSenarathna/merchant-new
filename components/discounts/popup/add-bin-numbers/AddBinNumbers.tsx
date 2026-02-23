'use client';

import React from 'react';

import { FiPlus, FiTrash2 } from 'react-icons/fi';
import EditModal from '@/components/discounts/popup/modal/Modal';
import './AddBinNumbers.scss';

interface AddBinNumbersModalProps {
  binNumbers: string[];
  onChange: (bins: string[]) => void;
  onClose: () => void;
  onSave: () => void;
}

export default function AddBinNumbersModal({
  binNumbers,
  onChange,
  onClose,
  onSave,
}: AddBinNumbersModalProps) {
  const handleAddBin = () => {
    onChange([...binNumbers, '']);
  };

  const handleBinChange = (index: number, value: string) => {
    const updated = [...binNumbers];
    updated[index] = value;
    onChange(updated);
  };

  const handleRemove = (index: number) => {
    const updated = [...binNumbers];
    updated.splice(index, 1);
    onChange(updated);
  };

  return (
    <EditModal
      title="Add BIN Numbers"
      onClose={onClose}
      onSave={onSave}
      saveLabel="Create Discount"
    >
      <div className="bin-input-list">
        {binNumbers.map((bin, index) => (
          <div key={index} className="bin-row">
            <input
              type="text"
              value={bin}
              onChange={(e) => handleBinChange(index, e.target.value)}
              placeholder="Enter BIN number"
              className="bin-input"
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
        ))}
        <div className="bin-row">
          <input
            placeholder="Add bin number"
            disabled
            className="bin-input disabled-input"
          />
          <button
            type="button"
            onClick={handleAddBin}
            className="icon-button add-button"
            aria-label="Add"
          >
            <FiPlus />
          </button>
        </div>
      </div>
    </EditModal>
  );
}
