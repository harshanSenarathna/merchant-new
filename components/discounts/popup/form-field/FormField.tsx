import React from 'react';
import './FormField.scss';
import { Option } from '@/types/page.types';
import CheckboxField from '../../../subscription-link/checkbox-field/CheckboxField';
import { FiUpload } from "react-icons/fi";
import Image from 'next/image';

interface FormFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: 'input' | 'select' | 'textarea' | 'date' | 'number' | 'image';
  options?: Option[];
  placeholder?: string;
  required?: boolean;
  requiredCheckbox?: boolean;
  requiredChecked?: boolean;
  onRequiredChange?: (val: boolean) => void;
  error?: string;
  suffix?: string;
  description?: string;
  className?: string;
}

export default function FormField({
  label,
  value,
  onChange,
  type = 'input',
  options = [],
  placeholder = '',
  required = false,
  requiredCheckbox = false,
  requiredChecked = false,
  onRequiredChange = () => {},
  suffix,
  description = '',
  className = '',
}: FormFieldProps) {
  return (
    <div className={`form-field ${className}`}>
      <div className='label-container'>
        <label className="form-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
        {requiredCheckbox && (
          <div className="required-checkbox-container">
            <CheckboxField
              label="Required Field"
              checked={requiredChecked}
              onChange={onRequiredChange}
            />
          </div>
        )}
      </div>

      {type === 'textarea' ? (
        <textarea
          className={`form-input ${className}`}
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      ) : type === 'select' ? (
        <select
          className="form-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          {options.map((opt, idx) => (
            <option key={idx} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
      )  : type === 'date' ? (
        <input
          className="form-input"
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : type === 'number' && suffix ? (
        <div className="input-with-suffix">
          <input
            className="form-input"
            type="number"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
          />
          <span className="suffix">{suffix}</span>
        </div>
      ) : type === 'image' ? (
        <div className="image-upload-box">
          <label className="upload-container">
            {value ? (
              <Image
                src={value}
                alt="Preview"
                className="preview-image"
                width={100}  // You must specify width and height
                height={100}
                unoptimized
              />
            ) : (
              <span className="upload-icon"><FiUpload /></span>
            )}
            <input
              type="file"
              accept="image/*"
              className="file-input"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    onChange(reader.result as string);
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
          </label>
        </div>
        ) : (
        <input
          className="form-input"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
      
    {description && <span className="field-description">{description}</span>}
    </div>
  );
}
