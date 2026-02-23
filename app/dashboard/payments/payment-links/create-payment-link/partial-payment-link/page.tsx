'use client';

import React, { useState } from 'react';
import PartialLinkForm from '@/components/payment-link/partical-link-form/PartialLinkForm';
import PartialLinkRight from '@/components/payment-link/partial-link-right/PartialLinkRight';

export default function PaymentLinkPage() {
  const [currency, setCurrency] = useState('LKR');
  const [amount, setAmount] = useState('');
  const [minimumPayableAmount, setMinimumPayableAmount] = useState('');
  const [paymentFor, setPaymentFor] = useState('');
  const [gatewayApplication, setGatewayApplication] = useState('Application 1');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [expire, setExpire] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');

  return (
    <div className="layout-body">
      <div className="left-section">
        <PartialLinkForm
          currency={currency} setCurrency={setCurrency}
          amount={amount} setAmount={setAmount}
          minimumPayableAmount={minimumPayableAmount} setMinimumPayableAmount={setMinimumPayableAmount}
          paymentFor={paymentFor} setPaymentFor={setPaymentFor}
          gatewayApplication={gatewayApplication} setGatewayApplication={setGatewayApplication}
          referenceNumber={referenceNumber} setReferenceNumber={setReferenceNumber}
          expire={expire} setExpire={setExpire}
          firstName={firstName} setFirstName={setFirstName}
          lastName={lastName} setLastName={setLastName}
          email={email} setEmail={setEmail}
          contactNumber={contactNumber} setContactNumber={setContactNumber}
        />
      </div>

      <div className="right-section">
        <PartialLinkRight
          reference="123456799"
          amount={parseFloat(amount) || 0}
          currency={currency}
          paymentFor={paymentFor}
          expiry={expire}
          firstName={firstName}
          lastName={lastName}
          email={email}
          contact={contactNumber}
          onCreate={() => console.log("Create")}
          onCancel={() => console.log("Cancel")}
        />
      </div>
    </div>
  );
}
