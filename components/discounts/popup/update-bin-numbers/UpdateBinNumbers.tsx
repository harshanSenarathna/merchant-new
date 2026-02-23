import { FiTrash2, FiPlus } from 'react-icons/fi';
import React from 'react';
import './UpdateBinNumbers.scss';

interface BinInputListProps {
  binNumbers: string[];
  onChange: (newBins: string[]) => void;
}

export default function UpdateBinNumbers({ binNumbers, onChange }: BinInputListProps) {
  const handleBinChange = (index: number, value: string) => {
    const updated = [...binNumbers];
    updated[index] = value;
    onChange(updated);
  };

  const handleAdd = () => onChange([...binNumbers, '']);

  const handleRemove = (index: number) => {
    const updated = [...binNumbers];
    updated.splice(index, 1);
    onChange(updated);
  };

  return (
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
          <button onClick={() => handleRemove(index)} className="icon-button remove-button" aria-label="Remove">
            <FiTrash2 />
          </button>
        </div>
      ))}
      <div className="bin-row">
        <input placeholder="Add bin number" disabled className="bin-input disabled-input" />
        <button onClick={handleAdd} className="icon-button add-button" aria-label="Add">
          <FiPlus />
        </button>
      </div>
    </div>
  );
}
