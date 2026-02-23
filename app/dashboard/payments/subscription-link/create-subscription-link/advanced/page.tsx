'use client';

import React, { useState } from 'react';
import CustomField from '@/components/subscription-link/custom-field/CustomField';
import '../CreateSubscriptionLink.scss';
import './Advanced.scss';
import FormField from '@/components/discounts/popup/form-field/FormField';
import ToggleSwitch from '@/components/subscription-link/toggle-switch/ToggleSwitch';

export default function AdvancedForm() {
  const [fields, setFields] = useState([0]);
  const [noticeType, setNoticeType] = useState('warning');
  const [noticeLabel, setNoticeLabel] = useState('');
  const [notice, setNotice] = useState('');
  const [termsAndConditions, setTermsAndConditions] = useState('');
  const [enabled, setEnabled] = useState(true);

  const noticeTypeOptions = [
    { value: 'warning', label: 'Warning' },
    { value: 'info', label: 'Info' },
    { value: 'error', label: 'Error' },
  ];

  const handleAddField = () => {
    setFields((prev) => [...prev, prev.length]);
  };

  return (
    <div className="general-form">
      <h2 className="section-title">Custom Fields</h2>

      {fields.map((_, idx) => (
        <CustomField key={idx} />
      ))}

      {/* Bottom-right Add Field button */}
      <div className="add-field-container">
        <button className="add-field-btn" onClick={handleAddField}>
          Add Field
        </button>
      </div>

      <div className='toggle-switch-container'>
        <h2 className="section-title">Notice</h2>
        <ToggleSwitch enabled={enabled} onToggle={() => setEnabled(!enabled)} />
      </div>

    <div className="row">
        <div className="field-group input-type-group">
            <FormField
            label="Notice Type"
            type="select"
            options={noticeTypeOptions}
            value={noticeType}
            onChange={setNoticeType}
            className="input-type-select"
            />
        </div>

        <div className="field-group label-name-group">
            <FormField
            label="Notice Label"
            value={noticeLabel}
            onChange={setNoticeLabel}
            placeholder="Note"
            />
        </div>
    </div>

        <FormField
        label="Notice"
        type="textarea"
        value={notice}
        onChange={setNotice}
        placeholder="Please ensure your university fee payment is completed before the due date to avoid any penalties.
Double-check the payment details before proceeding."
        className='text-area'
        />

      <div className='toggle-switch-container'>
        <h2 className="section-title">Terms and Conditions</h2>
        <ToggleSwitch enabled={enabled} onToggle={() => setEnabled(!enabled)} />
      </div>

        <FormField
        label="Terms and Conditions Content"
        type="textarea"
        value={termsAndConditions}
        onChange={setTermsAndConditions}
        placeholder="By proceeding, you agree to the Terms & Conditions."
        className='text-area'
        />

    </div>
  );
}
