import React from 'react';
import './Dropdown.scss';
import { DropdownFilterProps } from '@/types/core.types';


const DropdownFilter: React.FC<DropdownFilterProps> = ({
  options,
  value,
  onChange,
}) => {
  return (
    <select
      className="dropdown-filter"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
};

export default DropdownFilter;
