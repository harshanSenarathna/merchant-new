'use client';

import React, { useState } from 'react';
import PreAuthLinkForm from '@/components/payment-link/pre-auth-link-form/PreAuthLinkForm';
import PreAuthLinkRight from '@/components/payment-link/pre-auth-link-right/PreAuthLinkRight';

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
  const [authorizationAmount, setAuthorizationAmount] = useState('');
  const [authorizationHoldDuration, setAuthorizationHoldDuration] = useState('');
  const [capturingAmount, setCapturingAmount] = useState('');
  const [capturingDate, setCapturingDate] = useState('');

  return (
    <div className="layout-body">
      <div className="left-section">
        <PreAuthLinkForm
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
          authorizationAmount={authorizationAmount} setAuthorizationAmount={setAuthorizationAmount}
          authorizationHoldDuration={authorizationHoldDuration} setAuthorizationHoldDuration={setAuthorizationHoldDuration}
          capturingAmount={capturingAmount} setCapturingAmount={setCapturingAmount}
          capturingDate={capturingDate} setCapturingDate={setCapturingDate}
        />
      </div>

      <div className="right-section">
        <PreAuthLinkRight
          reference="123456799"
          amount={parseFloat(amount) || 0}
          currency={currency}
          paymentFor={paymentFor}
          expiry={expire}
          firstName={firstName}
          lastName={lastName}
          email={email}
          contact={contactNumber}
          authorizationAmount={authorizationAmount}
          authorizationHoldDuration={authorizationHoldDuration}
          capturingAmount={capturingAmount}
          capturingDate={capturingDate}
          onCreate={() => console.log("Create")}
          onCancel={() => console.log("Cancel")}
        />
      </div>
    </div>
  );
}
