import React from 'react';
import './ToggleButtonGroup.scss';

interface ToggleOption {
  label: string;
  sublabel?: string;
  value: string;
}

interface ToggleButtonGroupProps {
  label?: string;
  sublabel?: string;
  value: string;
  onChange: (val: string) => void;
  options: ToggleOption[];
  required?: boolean;
}
export default function ToggleButtonGroup({
  label,
  sublabel,
  value,
  onChange,
  options,
  required = false,
}: ToggleButtonGroupProps) {
  return (
    <div className="toggle-button-group">
      {label && <label className="group-label">
        {label}        
        {required && <span className="required">*</span>}</label>}
      {sublabel && <span className="group-sublabel">{sublabel}</span>}
      <div className="toggle-options">
        {options.map((opt) => (
          <button
            key={opt.value}
            className={`toggle-button ${value === opt.value ? 'active' : ''}`}
            onClick={() => onChange(opt.value)}
            type="button"
          >
            <span className="toggle-label">{opt.label}</span>
            {opt.sublabel && <span className="toggle-sublabel">{opt.sublabel}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
