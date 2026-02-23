'use client';

import React, { useState } from 'react';
import PaymentLinkForm from '@/components/payment-link/payment-link-form/PaymentLinkForm';
import PaymentLinkRight from '@/components/payment-link/payment-link-right/PaymentLinkRight';

export default function PaymentLinkPage() {
  const [currency, setCurrency] = useState('LKR');
  const [amount, setAmount] = useState('');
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
        <PaymentLinkForm
          currency={currency} setCurrency={setCurrency}
          amount={amount} setAmount={setAmount}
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
        <PaymentLinkRight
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
