import React from 'react';
import './CheckboxField.scss';

interface CheckboxFieldProps {
  label: string;
  checked?: boolean;
  onChange?: (val: boolean) => void;
}

export default function CheckboxField({ label, checked, onChange }: CheckboxFieldProps) {
  return (
    <label className="checkbox-field">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange && onChange(e.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}
