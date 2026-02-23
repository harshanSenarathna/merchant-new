import React from 'react';
import './ColorSelector.scss';

interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (color: string) => void;
  showHexValue?: boolean;
  className?: string;
}

const ColorPicker: React.FC<ColorPickerProps> = ({
  label,
  value,
  onChange,
  showHexValue = true,
  className = ''
}) => {
  return (
    <div className={`color-picker ${className}`}>
      <label className="color-label">{label}</label>
      <div className="color-box-wrapper">
        <div className="color-box" style={{ backgroundColor: value }}>
          <input
            type="color"
            className="color-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
        {showHexValue && <span className="color-value">{value}</span>}
      </div>
    </div>
  );
};


export default ColorPicker;
