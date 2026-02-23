'use client';

import React, { useState, useRef, useEffect } from 'react';
import { FaCog } from 'react-icons/fa';
import './ColumnVisibility.scss';

// Define the Column type explicitly
type Column = {
  label: string;
  key: string;
  visible: boolean;
};

interface Props {
  columns: Column[];
  onChange: (columns: Column[]) => void;
}

const ColumnVisibilityToggle = ({ columns, onChange }: Props) => {
  const [showMenu, setShowMenu] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const toggleColumn = (key: string) => {
    const updated = columns.map(col =>
      col.key === key ? { ...col, visible: !col.visible } : col
    );
    onChange(updated);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="column-toggle-wrapper" ref={wrapperRef}>
      <button className="toggle-button" onClick={() => setShowMenu(prev => !prev)}>
        <FaCog /> Edit Columns
      </button>
      {showMenu && (
        <div className="dropdown-menu">
          {columns.map(col => (
            <label key={col.key} className="dropdown-item">
              <input
                type="checkbox"
                checked={col.visible}
                onChange={() => toggleColumn(col.key)}
                className="checkbox"
              />
              {col.label}
            </label>
          ))}
        </div>
      )}
    </div>
  );
};

export default ColumnVisibilityToggle;
