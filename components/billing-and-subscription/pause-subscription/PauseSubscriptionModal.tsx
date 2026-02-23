'use client';

import React, { useState } from 'react';
import './PauseSubscriptionModal.scss';
import FormField from '@/components/discounts/popup/form-field/FormField';

interface PauseSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (resumeDate: string) => void;
}

const PauseSubscriptionModal: React.FC<PauseSubscriptionModalProps> = ({
  isOpen,
  onClose,
  onSave,
}) => {
  const [resumeDate, setResumeDate] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    if (resumeDate) onSave(resumeDate);
  };

  return (
    <div className="pause-modal-backdrop">
      <div className="pause-modal">
        <h3>Pause Subscription</h3>
        <p className='small-text'>You can pause your subscription for up to 3 months.</p>
        <p className="small-text">
          During this time, all OnePay services including premium features, add-ons,
          and billing functions will be temporarily disabled.
        </p>
        <p className="small-text">You will not be charged while your subscription is paused.</p>
        <p className="small-text last">You can resume your subscription anytime within the pause period.</p>

        <FormField
          type="date"
          label="Pause Until"
          placeholder='Select resume date'
          value={resumeDate}
          onChange={setResumeDate}
          className="date-picker"
          required
        />

        <div className="modal-actions">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="save-btn" onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
};

export default PauseSubscriptionModal;
