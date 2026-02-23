'use client';

import React from 'react';
import '../payment-link-right/PaymentLinkRight.scss';

interface PreAuthLinkRightProps {
  reference: string;
  amount: number;
  currency: string;
  paymentFor: string;
  expiry: string;
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  authorizationAmount: string;
  authorizationHoldDuration: string;
  capturingAmount: string;
  capturingDate: string;
  onCreate: () => void;
  onCancel: () => void;
}

const PreAuthLinkRight: React.FC<PreAuthLinkRightProps> = ({
  reference,
  amount,
  currency,
  paymentFor,
  expiry,
  firstName,
  lastName,
  email,
  contact,
  authorizationAmount,
  authorizationHoldDuration,
  capturingAmount,
  capturingDate,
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
        <div><strong>Authorization Amount</strong><span>{authorizationAmount}</span></div>
        <div><strong>Authorization Hold DUration</strong><span>{authorizationHoldDuration}</span></div>
        <div><strong>Capturing Amount</strong><span>{capturingAmount}</span></div>
        <div><strong>Capturing Date</strong><span>{capturingDate}</span></div>
        <div><strong>Expiry date & time</strong><span>{expiry}</span></div>
        <div><strong>First name</strong><span>{firstName}</span></div>
        <div><strong>Last name</strong><span>{lastName}</span></div>
        <div><strong>Email</strong><span>{email}</span></div>
        <div><strong>Contact number</strong><span>{contact}</span></div>
      </div>

      <div className="summary-actions">
        <button className="cancel-btn" onClick={onCancel}>Cancel</button>
        <button className="create-btn" onClick={onCreate}>Create Link</button>
      </div>
    </div>
  );
};

export default PreAuthLinkRight;
