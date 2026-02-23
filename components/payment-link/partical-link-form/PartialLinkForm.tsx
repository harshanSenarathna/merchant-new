'use client';

import React from 'react';
import FormField from '@/components/discounts/popup/form-field/FormField';
import { Option } from '@/types/page.types';
import '../../../app/dashboard/payments/subscription-link/create-subscription-link/CreateSubscriptionLink.scss';

interface PartialLinkFormProps {
  currency: string;
  setCurrency: (val: string) => void;
  amount: string;
  setAmount: (val: string) => void;
  minimumPayableAmount: string;
  setMinimumPayableAmount: (val: string) => void;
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
}

const currencyOptions: Option[] = [
  { label: 'LKR', value: 'LKR' },
  { label: 'USD', value: 'USD' },
];

const gatewayApplicationOptions: Option[] = [
  { label: 'Application 1', value: 'app1' },
  { label: 'Application 2', value: 'app2' },
];

const PartialLinkForm: React.FC<PartialLinkFormProps> = ({
  currency,
  setCurrency,
  amount,
  setAmount,
  minimumPayableAmount,
  setMinimumPayableAmount,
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
}) => {
  return (
    <div className="general-form">
      <div className="form-header">
        <h2 className="section-title">Link Info</h2>
      </div>

      <div className="row-3col">
        <FormField
          label="Currency"
          type="select"
          value={currency}
          onChange={setCurrency}
          options={currencyOptions}
          placeholder="Select currency"
          required
        />
        <FormField
          label="Amount"
          value={amount}
          onChange={setAmount}
          placeholder="Enter amount"
          required
        />
        <FormField
          label="Minimum Payable Amount (Optional)"
          value={minimumPayableAmount}
          onChange={setMinimumPayableAmount}
          placeholder="Enter minimum payable amount"
          required
        />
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

export default PartialLinkForm;
