'use client';

import React, { useState } from 'react';
import FormField from '../../discounts/popup/form-field/FormField';
import './CustomField.scss';
import AddOptionsModal from '../add-options-modal/AddOptionsModal';

export default function CustomField() {
  const [inputType, setInputType] = useState('');
  const [labelName, setLabelName] = useState('');
  const [placeholder, setPlaceholder] = useState('');
  const [isRequired, setIsRequired] = useState(false);
  const [selectOptions, setSelectOptions] = useState<string[]>(['']);
  const [showModal, setShowModal] = useState(false);

  const inputTypes = [
    { value: 'input', label: 'Input' },
    { value: 'select', label: 'Select' },
    { value: 'textarea', label: 'Textarea' },
    { value: 'date', label: 'Date' },
    { value: 'number', label: 'Number' },
  ];



const handleManageOptions = () => setShowModal(true);

return (
  <div className="custom-field">
    {/* Row 1: Input Type and Label Name */}
    <div className="row">
        <div className="field-group input-type-group">
            <FormField
            label="Input Type"
            type="select"
            options={inputTypes}
            value={inputType}
            onChange={setInputType}
            className="input-type-select"
            />
        </div>

        <div className="field-group label-name-group">
            <FormField
            label="Label Name"
            value={labelName}
            onChange={setLabelName}
            placeholder="Enter custom value"
            requiredCheckbox={true}
            requiredChecked={isRequired}
            onRequiredChange={setIsRequired}
            />
        </div>

        {inputType === 'select' && (
            <div className="field-group dots-btn-group">
            <button type="button" className="three-dot-btn" onClick={handleManageOptions}>
                ...
            </button>
            </div>
        )}
        <AddOptionsModal
          isOpen={showModal}
          options={selectOptions}
          onChange={setSelectOptions}
          onClose={() => setShowModal(false)}
          onSave={() => {
            // You can validate or log here
            setShowModal(false);
          }}
        />
    </div>

    {/* Row 2: Placeholder aligned vertically with Label */}
    <div className="row">
      <div className="field-group__placeholder">
        <FormField
          label="Placeholder"
          value={placeholder}
          onChange={setPlaceholder}
          placeholder="Enter placeholder text"
        />
      </div>
    </div>
  </div>
);
}
