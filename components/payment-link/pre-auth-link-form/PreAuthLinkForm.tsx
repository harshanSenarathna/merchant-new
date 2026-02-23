'use client';

import React from 'react';
import FormField from '@/components/discounts/popup/form-field/FormField';
import { Option } from '@/types/page.types';
import '../../../app/dashboard/payments/subscription-link/create-subscription-link/CreateSubscriptionLink.scss';

interface PreAuthLinkFormProps {
  currency: string;
  setCurrency: (val: string) => void;
  amount: string;
  setAmount: (val: string) => void;
  paymentFor: string;
  setPaymentFor: (val: string) => void;
  gatewayApplication: string;
  setGatewayApplication: (val: string) => void;
  referenceNumber: string;
  setReferenceNumber: (val: string) => void;
  expire: string;
  setExpire: (val: string) => void;
  firstName: string;
  setFirstName: (val: string) => void;
  lastName: string;
  setLastName: (val: string) => void;
  email: string;
  setEmail: (val: string) => void;
  contactNumber: string;
  setContactNumber: (val: string) => void;
  authorizationAmount: string;
  setAuthorizationAmount: (val: string) => void;
  authorizationHoldDuration: string;
  setAuthorizationHoldDuration: (val: string) => void;
  capturingAmount: string;
  setCapturingAmount: (val: string) => void;
  capturingDate: string;
  setCapturingDate: (val: string) => void;
}

const currencyOptions: Option[] = [
  { label: 'LKR', value: 'LKR' },
  { label: 'USD', value: 'USD' },
];

const gatewayApplicationOptions: Option[] = [
  { label: 'Application 1', value: 'app1' },
  { label: 'Application 2', value: 'app2' },
];

const PreAuthLinkForm: React.FC<PreAuthLinkFormProps> = ({
  currency,
  setCurrency,
  paymentFor,
  setPaymentFor,
  gatewayApplication,
  setGatewayApplication,
  referenceNumber,
  setReferenceNumber,
  expire,
  setExpire,
  firstName,
  setFirstName,
  lastName,
  setLastName,
  email,
  setEmail,
  contactNumber,
  setContactNumber,
  authorizationAmount,
  setAuthorizationAmount,
  authorizationHoldDuration,
  setAuthorizationHoldDuration,
  capturingAmount,
  setCapturingAmount,
  capturingDate,
  setCapturingDate
}) => {
  return (
    <div className="general-form">
      <div className="form-header">
        <h2 className="section-title">Link Info</h2>
      </div>

        <div className="row-1col">
            <FormField label="Currency" type="select" value={currency} onChange={setCurrency} options={currencyOptions} placeholder="Select currency" required />
        </div>

        <div className="row-2col">
            <FormField label="Authorization Amount" value={authorizationAmount} onChange={setAuthorizationAmount} placeholder="Enter amount" required />
            <FormField label="Authorization Hold Duration" value={authorizationHoldDuration} onChange={setAuthorizationHoldDuration} placeholder="Enter hold duration" suffix='Days' required />
        </div>

        <div className="row-2col">
            <FormField label="Capturing Amount" value={capturingAmount} onChange={setCapturingAmount} placeholder="Enter amount" required />
            <FormField label="Capturing Date" type='date' value={capturingDate} onChange={setCapturingDate} required />
        </div>

      <div className="row-1col">
        <FormField
          label="Payment For"
          type="textarea"
          value={paymentFor}
          onChange={setPaymentFor}
          placeholder="Enter reason for payment"
          className="text-area"
          required
        />
      </div>

      <h2 className="section-title">Gateway Details</h2>

      <div className="row-3col">
        <FormField
          label="Gateway Application"
          type="select"
          value={gatewayApplication}
          onChange={setGatewayApplication}
          options={gatewayApplicationOptions}
          placeholder="Select application"
          required
        />
        <FormField
          label="Reference Number (Optional)"
          value={referenceNumber}
          onChange={setReferenceNumber}
          placeholder="Enter reference number"
        />
        <FormField
          label="Expiry Date & Time"
          type="date"
          value={expire}
          onChange={setExpire}
          placeholder="12-05-2025 : 12.59PM"
          required
        />
      </div>

      <h2 className="section-title">Customer Details</h2>

      <div className="row-2col">
        <FormField
          label="First Name"
          value={firstName}
          onChange={setFirstName}
          placeholder="Enter first name"
          required
        />
        <FormField
          label="Last Name"
          value={lastName}
          onChange={setLastName}
          placeholder="Enter last name"
          required
        />
      </div>

      <div className="row-2col">
        <FormField
          label="Email"
          value={email}
          onChange={setEmail}
          placeholder="Enter email"
          required
        />
        <FormField
          label="Contact Number"
          value={contactNumber}
          onChange={setContactNumber}
          placeholder="Enter contact number"
          required
        />
      </div>
    </div>
  );
};

export default PreAuthLinkForm;
