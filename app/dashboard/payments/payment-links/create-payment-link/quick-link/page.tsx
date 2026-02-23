'use client';

import React, { useState } from 'react';
import QuickLinkForm from '@/components/payment-link/quick-link-form/QuickLinkForm';
import QuickLinkRight from '@/components/payment-link/quick-link-right/QuickLinkRight';

export default function QuickLinkPage() {
  const [currency, setCurrency] = useState('LKR');
  const [amount, setAmount] = useState('');
  const [paymentFor, setPaymentFor] = useState('');
  const [gatewayApplication, setGatewayApplication] = useState('Application 1');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [expire, setExpire] = useState('');

  return (
    <div className="layout-body">
      <div className="left-section">
        <QuickLinkForm
          currency={currency} setCurrency={setCurrency}
          amount={amount} setAmount={setAmount}
          paymentFor={paymentFor} setPaymentFor={setPaymentFor}
          gatewayApplication={gatewayApplication} setGatewayApplication={setGatewayApplication}
          referenceNumber={referenceNumber} setReferenceNumber={setReferenceNumber}
          expire={expire} setExpire={setExpire}
        />
      </div>

      <div className="right-section">
        <QuickLinkRight
          reference="123456799"
          amount={parseFloat(amount) || 0}
          currency={currency}
          paymentFor={paymentFor}
          expiry={expire}
          onCreate={() => console.log("Create")}
          onCancel={() => console.log("Cancel")}
        />
      </div>
    </div>
  );
}
