'use client';

import React from 'react';
import '../payment-link-right/PaymentLinkRight.scss';

interface QuickLinkRightProps {
  reference: string;
  amount: number;
  currency: string;
  paymentFor: string;
  expiry: string;
  onCreate: () => void;
  onCancel: () => void;
}

const QuickLinkRight: React.FC<QuickLinkRightProps> = ({
  reference,
  amount,
  currency,
  paymentFor,
  expiry,
  onCreate,
  onCancel
}) => {
  return (
    <div className="payment-link-summary">
      <div className="summary-header">
        <h3>Summary</h3>
        <span className="ref">Ref: {reference}</span>
      </div>

      <div className="amount-box">
        <h2>{currency} {amount.toLocaleString()}</h2>
        <p>Sri Lanka Rupees</p>
      </div>

      <div className="summary-details">
        <div><strong>Payment for</strong><span>{paymentFor}</span></div>
        <div><strong>Expiry date & time</strong><span>{expiry}</span></div>
      </div>

      <div className="summary-actions">
        <button className="cancel-btn" onClick={onCancel}>Cancel</button>
        <button className="create-btn" onClick={onCreate}>Create Link</button>
      </div>
    </div>
  );
};

export default QuickLinkRight;
